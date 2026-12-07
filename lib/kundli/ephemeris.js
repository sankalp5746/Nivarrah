// lib/kundli/ephemeris.js
import * as Astronomy from 'astronomy-engine';
import { RASHIS, NAKSHATRAS, PLANETS, PLANET_DIGNITIES } from './constants.js';

/**
 * Calculates Ayanamsa for a given AstroTime and selected ayanamsa code
 * Benchmark: Indian Calendar Reform Committee / AstroSage Lahiri (Chitrapaksha)
 */
export function calculateAyanamsa(time, ayanamsaCode = 'lahiri') {
  if (ayanamsaCode === 'sayan') return 0; // Tropical zodiac has 0 ayanamsa

  // T is Julian centuries from J2000.0 (2000-01-01 12:00 TT)
  const T = time.tt / 36525.0;

  // Indian Calendar Reform Committee Lahiri Ayanamsa:
  // J2000 value: 23° 51' 25.532" = 23.8570922°
  // Precession speed: 5028.7962" per century = 1.39688783° per century
  const lahiriAyan = 23.8570922 + 1.39688783 * T;

  switch (ayanamsaCode) {
    case 'lahiri':
      return lahiriAyan;
    case 'raman':
      // B.V. Raman ayanamsa: approximately 1° 27' less than Lahiri at J2000
      return lahiriAyan - 1.45833;
    case 'kp_new':
      // KP New ayanamsa: approximately 0° 06' less than Lahiri
      return lahiriAyan - 0.1000;
    case 'kp_old':
      // KP Old ayanamsa: approximately 0° 12' less than Lahiri
      return lahiriAyan - 0.2000;
    case 'khullar':
      // KP Khullar
      return lahiriAyan - 0.0850;
    default:
      return lahiriAyan;
  }
}

/**
 * Normalizes angular degree to [0, 360)
 */
export function normalize360(deg) {
  return ((deg % 360) + 360) % 360;
}

/**
 * Converts decimal degree into { deg, min, sec, dmsString }
 */
export function degToDMS(degVal) {
  const normalized = normalize360(degVal);
  const rem = normalized % 30; // degree within current sign
  const d = Math.floor(rem);
  const m = Math.floor((rem - d) * 60);
  const s = Math.round(((rem - d) * 60 - m) * 60);
  return {
    deg: d,
    min: m,
    sec: s,
    dmsString: `${String(d).padStart(2, '0')}-${String(m).padStart(2, '0')}-${String(s).padStart(2, '0')}`,
    fullDms: `${String(d).padStart(2, '0')}° ${String(m).padStart(2, '0')}' ${String(s).padStart(2, '0')}"`
  };
}

/**
 * Resolves Nakshatra and Pada from absolute longitude
 */
export function getNakshatraInfo(longitude) {
  const norm = normalize360(longitude);
  const nakIndex = Math.floor(norm / (360 / 27)); // 0 to 26
  const nak = NAKSHATRAS[nakIndex] || NAKSHATRAS[0];
  const arcInNak = norm % (360 / 27);
  const pada = Math.floor(arcInNak / (360 / 108)) + 1; // 1 to 4
  return {
    nakshatraIndex: nakIndex,
    nakshatraName: nak.name,
    nakshatraHindi: nak.hindi,
    pada: pada,
    nakshatraLord: nak.lord
  };
}

/**
 * Calculates planetary positions for all 9 grahas + outer planets + nodes
 */
export function calculatePlanetaryPositions(utcDate, ayanamsaCode = 'lahiri', nodeMethod = 'mean') {
  const time = new Astronomy.AstroTime(utcDate);
  const ayanamsaVal = calculateAyanamsa(time, ayanamsaCode);
  const T = time.tt / 36525.0;

  // Small delta for calculating planetary speed/motion (1 hour)
  const deltaHours = 1.0;
  const dateNext = new Date(utcDate.getTime() + deltaHours * 3600 * 1000);

  // 1. Sun
  const sunPos = Astronomy.SunPosition(utcDate);
  const sunPosNext = Astronomy.SunPosition(dateNext);
  const sunTrop = sunPos.elon;
  const sunSpeed = (sunPosNext.elon - sunPos.elon) / deltaHours;

  // 2. Moon
  const moonVec = Astronomy.GeoVector(Astronomy.Body.Moon, utcDate, true);
  const moonVecNext = Astronomy.GeoVector(Astronomy.Body.Moon, dateNext, true);
  const moonTrop = Astronomy.Ecliptic(moonVec).elon;
  const moonTropNext = Astronomy.Ecliptic(moonVecNext).elon;
  const moonSpeed = (moonTropNext - moonTrop) / deltaHours;

  // Helper for other planets
  function getBodyCoords(bodyName) {
    const body = Astronomy.Body[bodyName];
    const v1 = Astronomy.GeoVector(body, utcDate, true);
    const v2 = Astronomy.GeoVector(body, dateNext, true);
    const l1 = Astronomy.Ecliptic(v1).elon;
    let l2 = Astronomy.Ecliptic(v2).elon;
    if (l2 - l1 > 180) l2 -= 360;
    if (l1 - l2 > 180) l2 += 360;
    const speed = (l2 - l1) / deltaHours;
    return { tropLon: l1, speed, isRetro: speed < 0 };
  }

  const marsCoords = getBodyCoords('Mars');
  const mercuryCoords = getBodyCoords('Mercury');
  const jupiterCoords = getBodyCoords('Jupiter');
  const venusCoords = getBodyCoords('Venus');
  const saturnCoords = getBodyCoords('Saturn');
  const uranusCoords = getBodyCoords('Uranus');
  const neptuneCoords = getBodyCoords('Neptune');
  const plutoCoords = getBodyCoords('Pluto');

  // Lunar Nodes: Rahu and Ketu
  // Formula for Mean Ascending Lunar Node (IAU standard formula):
  // Omega = 125.044555 - 1934.1361849 * T + 0.0020762 * T^2
  let rahuTrop;
  if (nodeMethod === 'true') {
    // True node includes periodic lunar perturbations
    const meanOmega = 125.044555 - 1934.1361849 * T;
    const sunMean = 280.4665 + 36000.7698 * T;
    const moonMean = 218.3165 + 481267.8813 * T;
    const pert = -1.4979 * Math.sin(((2 * (moonMean - meanOmega)) * Math.PI) / 180)
                 - 0.1500 * Math.sin(((sunMean) * Math.PI) / 180);
    rahuTrop = normalize360(meanOmega + pert);
  } else {
    // Mean node (classical Vedic default)
    rahuTrop = normalize360(125.044555 - 1934.1361849 * T + 0.0020762 * T * T);
  }
  const ketuTrop = normalize360(rahuTrop + 180);

  const rawBodies = [
    { key: 'Sun', trop: sunTrop, isRetro: false, speed: sunSpeed * 24 },
    { key: 'Moon', trop: moonTrop, isRetro: false, speed: moonSpeed * 24 },
    { key: 'Mars', trop: marsCoords.tropLon, isRetro: marsCoords.isRetro, speed: marsCoords.speed * 24 },
    { key: 'Mercury', trop: mercuryCoords.tropLon, isRetro: mercuryCoords.isRetro, speed: mercuryCoords.speed * 24 },
    { key: 'Jupiter', trop: jupiterCoords.tropLon, isRetro: jupiterCoords.isRetro, speed: jupiterCoords.speed * 24 },
    { key: 'Venus', trop: venusCoords.tropLon, isRetro: venusCoords.isRetro, speed: venusCoords.speed * 24 },
    { key: 'Saturn', trop: saturnCoords.tropLon, isRetro: saturnCoords.isRetro, speed: saturnCoords.speed * 24 },
    { key: 'Rahu', trop: rahuTrop, isRetro: true, speed: -0.0529 },
    { key: 'Ketu', trop: ketuTrop, isRetro: true, speed: -0.0529 },
    { key: 'Uranus', trop: uranusCoords.tropLon, isRetro: uranusCoords.isRetro, speed: uranusCoords.speed * 24 },
    { key: 'Neptune', trop: neptuneCoords.tropLon, isRetro: neptuneCoords.isRetro, speed: neptuneCoords.speed * 24 },
    { key: 'Pluto', trop: plutoCoords.tropLon, isRetro: plutoCoords.isRetro, speed: plutoCoords.speed * 24 }
  ];

  // Map to sidereal coordinates and add complete Vedic attributes
  const planetsList = rawBodies.map(b => {
    const meta = PLANETS[b.key] || { name: b.key, abbr: b.key.substring(0, 2), vedic: b.key, color: '#0f172a' };
    const siderealLon = normalize360(b.trop - ayanamsaVal);
    const signIndex = Math.floor(siderealLon / 30); // 0 to 11
    const rashi = RASHIS[signIndex] || RASHIS[0];
    const dms = degToDMS(siderealLon);
    const nak = getNakshatraInfo(siderealLon);

    // Dignity evaluation
    let dignity = 'Neutral';
    const digRules = PLANET_DIGNITIES[b.key];
    if (digRules) {
      const signNum = signIndex + 1;
      if (signNum === digRules.exalted) {
        dignity = 'Exalted';
      } else if (signNum === digRules.debilitated) {
        dignity = 'Debilitated';
      } else if (digRules.own && digRules.own.includes(signNum)) {
        dignity = 'Own Sign';
      } else if (digRules.friends && digRules.friends.includes(signNum)) {
        dignity = 'Friendly';
      } else if (digRules.enemies && digRules.enemies.includes(signNum)) {
        dignity = 'Enemy';
      }
    }

    // Combust check with Sun (except Sun, Rahu, Ketu)
    let isCombust = false;
    if (!['Sun', 'Rahu', 'Ketu', 'Uranus', 'Neptune', 'Pluto'].includes(b.key)) {
      const sunSid = normalize360(sunTrop - ayanamsaVal);
      let diff = Math.abs(siderealLon - sunSid);
      if (diff > 180) diff = 360 - diff;
      const orbs = { Moon: 12, Mars: 17, Mercury: 14, Jupiter: 11, Venus: 10, Saturn: 15 };
      if (diff <= (orbs[b.key] || 10)) {
        isCombust = true;
      }
    }

    return {
      key: b.key,
      name: meta.name,
      abbr: meta.abbr,
      vedic: meta.vedic,
      color: meta.color,
      tropicalLongitude: b.trop,
      siderealLongitude: siderealLon,
      signNumber: signIndex + 1, // 1-indexed (1=Aries ... 12=Pisces)
      signIndex: signIndex,      // 0-indexed
      signName: rashi.name,
      signHindi: rashi.hindi,
      signLord: rashi.lord,
      degInSign: dms.deg,
      minInSign: dms.min,
      secInSign: dms.sec,
      dmsString: dms.dmsString,
      fullDms: dms.fullDms,
      nakshatraName: nak.nakshatraName,
      nakshatraHindi: nak.nakshatraHindi,
      pada: nak.pada,
      nakshatraLord: nak.nakshatraLord,
      isRetro: b.isRetro,
      isCombust,
      dignity,
      speed: b.speed
    };
  });

  return {
    ayanamsaCode,
    ayanamsaValue: ayanamsaVal,
    ayanamsaDms: degToDMS(ayanamsaVal).dmsString,
    planets: planetsList
  };
}
