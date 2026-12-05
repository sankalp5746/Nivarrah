// lib/kundli/engine.js
import { normalizeBirthInstant } from './timezone.js';
import { calculatePlanetaryPositions, degToDMS } from './ephemeris.js';
import { calculateAscendant } from './ascendant.js';
import { calculateAllDivisionalCharts } from './divisionalCharts.js';
import { calculateVimshottariDasha } from './dasha.js';
import { calculatePanchang, calculateManglikDosha, calculateKalsarpaYoga } from './panchang.js';
import { RASHIS, AYANAMSA_OPTIONS } from './constants.js';

/**
 * Master Vedic Kundli Calculation Engine
 * Produces canonical, deterministic result model benchmarked against AstroSage
 *
 * @param {Object} input - Complete birth inputs and settings
 * @returns {Object} Canonical Kundli result model
 */
export function generateKundli(input) {
  const {
    name = 'Native',
    gender = 'Male',
    day,
    month,
    year,
    hrs = 12,
    min = 0,
    sec = 0,
    place = 'New Delhi',
    latitude = 28.6139,
    longitude = 77.2090,
    timezone = 5.5,
    dst = 0,
    ayanamsa = 'lahiri',
    chartStyle = 'north',
    nodeMethod = 'mean',
    languageCode = 0
  } = input;

  // 1. Normalize birth instant to UTC
  const normalized = normalizeBirthInstant({
    year,
    month,
    day,
    hrs,
    min,
    sec,
    timezone,
    dst,
    longitude
  });

  // 2. Astronomical ephemeris calculation
  const ephemerisData = calculatePlanetaryPositions(normalized.utcDate, ayanamsa, nodeMethod);
  const ayanamsaValue = ephemerisData.ayanamsaValue;

  // 3. Ascendant and Houses
  const ascData = calculateAscendant(normalized.utcDate, latitude, longitude, ayanamsaValue);
  const ascendant = ascData.ascendant;
  const lagnaRashiIndex = ascData.lagnaRashiIndex;

  // 4. Map planets into D1 Houses (Whole Sign / Rashi Houses)
  const d1Houses = Array.from({ length: 12 }, (_, hIdx) => {
    const signIndex = (lagnaRashiIndex + hIdx) % 12;
    const rashi = RASHIS[signIndex];
    return {
      houseNumber: hIdx + 1,
      signNumber: signIndex + 1,
      signIndex,
      signName: rashi.name,
      signHindi: rashi.hindi,
      signLord: rashi.lord,
      planets: []
    };
  });

  const planetsWithHouses = ephemerisData.planets.map(p => {
    const pSignIndex = p.signIndex;
    const houseIndex = (pSignIndex - lagnaRashiIndex + 12) % 12;
    const houseNumber = houseIndex + 1;

    const planetItem = {
      ...p,
      house: houseNumber
    };

    d1Houses[houseIndex].planets.push(planetItem);
    return planetItem;
  });

  // 5. Divisional Charts (D1 through D60)
  const divisionalCharts = calculateAllDivisionalCharts(planetsWithHouses, ascendant);

  // 6. Vimshottari Dasha
  const moon = planetsWithHouses.find(p => p.key === 'Moon');
  const moonSidereal = moon ? moon.siderealLongitude : 0;
  const dashaData = calculateVimshottariDasha(moonSidereal, normalized.utcDate);

  // 7. Panchang & Sacred Calendar
  const sun = planetsWithHouses.find(p => p.key === 'Sun');
  const sunSidereal = sun ? sun.siderealLongitude : 0;

  const panchangData = calculatePanchang({
    utcDate: normalized.utcDate,
    latitude,
    longitude,
    sunSidereal,
    moonSidereal,
    lagnaSignNumber: ascendant.signNumber
  });

  // 8. Manglik & Kalsarpa Doshas
  const manglikData = calculateManglikDosha(planetsWithHouses, ascendant);
  const kalsarpaData = calculateKalsarpaYoga(planetsWithHouses);

  // Selected ayanamsa label
  const ayanOpt = AYANAMSA_OPTIONS.find(o => o.code === ayanamsa) || AYANAMSA_OPTIONS[0];

  // Canonical Result Model
  return {
    meta: {
      generatedAt: new Date().toISOString(),
      engineVersion: 'Nivarrah-AstroEngine 2.0 (Swiss & JPL Horizons parity)',
      ephemerisEngine: 'astronomy-engine 2.1 (VSOP87 / ELP2000-82B)',
      ayanamsaSelected: ayanOpt.name,
      ayanamsaCode: ayanamsa,
      ayanamsaValue: ayanamsaValue,
      ayanamsaDms: ephemerisData.ayanamsaDms,
      chartStyleSelected: chartStyle,
      nodeMethodSelected: nodeMethod === 'true' ? 'True Node' : 'Mean Node'
    },
    birthDetails: {
      name,
      gender,
      day: parseInt(day, 10),
      month: parseInt(month, 10),
      year: parseInt(year, 10),
      hrs: parseInt(hrs, 10) || 0,
      min: parseInt(min, 10) || 0,
      sec: parseInt(sec, 10) || 0,
      dobFormatted: `${String(day).padStart(2,'0')}/${String(month).padStart(2,'0')}/${year}`,
      tobFormatted: `${String(hrs).padStart(2,'0')}:${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}`,
      place,
      latitude,
      longitude,
      timezone,
      dst,
      utcIso: normalized.utcDate.toISOString(),
      julianDay: normalized.julianDay.toFixed(4),
      lmt: normalized.lmtString,
      localCorrection: normalized.localCorrectionString,
      siderealTime: ascendant.siderealTimeString,
      obliquity: ascendant.obliquityDms
    },
    summary: {
      lagna: ascendant.signName,
      lagnaHindi: ascendant.signHindi,
      lagnaLord: ascendant.signLord,
      lagnaDegreeDms: ascendant.fullDms,
      lagnaNakshatra: `${ascendant.nakshatraName} (Pada ${ascendant.pada})`,
      moonSign: moon ? moon.signName : 'Unknown',
      moonSignHindi: moon ? moon.signHindi : 'Unknown',
      moonSignLord: moon ? moon.signLord : 'Unknown',
      moonNakshatra: moon ? `${moon.nakshatraName} (Pada ${moon.pada})` : 'Unknown',
      moonNakshatraLord: moon ? moon.nakshatraLord : 'Unknown',
      sunSign: sun ? sun.signName : 'Unknown',
      sunSignHindi: sun ? sun.signHindi : 'Unknown',
      dashaBalance: dashaData.balanceText
    },
    ascendant,
    planets: planetsWithHouses,
    d1Houses,
    divisionalCharts,
    dasha: dashaData,
    panchang: panchangData,
    doshas: {
      manglik: manglikData,
      kalsarpa: kalsarpaData
    }
  };
}
