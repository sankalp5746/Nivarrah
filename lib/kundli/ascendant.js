// lib/kundli/ascendant.js
import * as Astronomy from 'astronomy-engine';
import { RASHIS, PLANETS } from './constants.js';
import { normalize360, degToDMS, getNakshatraInfo } from './ephemeris.js';

/**
 * Calculates the Ascendant (Lagna) and 12 house positions
 * @param {Date} utcDate - Normalized UTC birth instant
 * @param {number} latitude - Geographic latitude (-90 to +90)
 * @param {number} longitude - Geographic longitude (-180 to +180)
 * @param {number} ayanamsaVal - Calculated ayanamsa in degrees
 * @returns {Object} Ascendant details and 12 houses
 */
export function calculateAscendant(utcDate, latitude, longitude, ayanamsaVal) {
  const time = new Astronomy.AstroTime(utcDate);

  // Greenwich Apparent Sidereal Time (GAST) in hours
  const gastHours = Astronomy.SiderealTime(utcDate);

  // Local Apparent Sidereal Time (LAST) in hours
  const lastHours = normalize360((gastHours * 15) + longitude) / 15;

  // Obliquity of the Ecliptic
  const T = time.tt / 36525.0;
  const epsDeg = 23.43929111 - 0.013004167 * T - 0.000000164 * T * T + 0.000000504 * T * T * T;

  // Ascendant spherical trigonometry formula:
  // theta = LAST * 15 degrees
  // y = cos(theta)
  // x = -sin(theta) * cos(eps) - tan(phi) * sin(eps)
  // Ascendant = atan2(y, x)
  const thetaRad = (lastHours * 15 * Math.PI) / 180;
  const phiRad = (latitude * Math.PI) / 180;
  const epsRad = (epsDeg * Math.PI) / 180;

  const y = Math.cos(thetaRad);
  const x = -Math.sin(thetaRad) * Math.cos(epsRad) - Math.tan(phiRad) * Math.sin(epsRad);

  let tropicalAscRad = Math.atan2(y, x);
  let tropicalAscDeg = (tropicalAscRad * 180) / Math.PI;
  tropicalAscDeg = normalize360(tropicalAscDeg);

  // Sidereal Ascendant
  const siderealAscDeg = normalize360(tropicalAscDeg - ayanamsaVal);
  const lagnaSignIndex = Math.floor(siderealAscDeg / 30); // 0 to 11
  const lagnaRashi = RASHIS[lagnaSignIndex] || RASHIS[0];
  const dms = degToDMS(siderealAscDeg);
  const nak = getNakshatraInfo(siderealAscDeg);

  // Format sidereal time to HH:MM:SS
  const stH = Math.floor(lastHours);
  const stM = Math.floor((lastHours - stH) * 60);
  const stS = Math.floor(((lastHours - stH) * 60 - stM) * 60);
  const siderealTimeString = `${String(stH).padStart(2, '0')}.${String(stM).padStart(2, '0')}.${String(stS).padStart(2, '0')}`;

  const ascendantInfo = {
    key: 'Asc',
    name: 'Ascendant (Lagna)',
    abbr: 'Asc',
    vedic: 'लग्न',
    color: '#1e293b',
    tropicalLongitude: tropicalAscDeg,
    siderealLongitude: siderealAscDeg,
    signNumber: lagnaSignIndex + 1,
    signIndex: lagnaSignIndex,
    signName: lagnaRashi.name,
    signHindi: lagnaRashi.hindi,
    signLord: lagnaRashi.lord,
    degInSign: dms.deg,
    minInSign: dms.min,
    secInSign: dms.sec,
    dmsString: dms.dmsString,
    fullDms: dms.fullDms,
    nakshatraName: nak.nakshatraName,
    nakshatraHindi: nak.nakshatraHindi,
    pada: nak.pada,
    nakshatraLord: nak.nakshatraLord,
    siderealTimeString,
    obliquityDms: degToDMS(epsDeg).dmsString
  };

  // Build 12 Houses according to Vedic Whole Sign / Rashi Houses
  // House 1: Lagna sign
  // House 2: Lagna sign + 1 ...
  const houses = Array.from({ length: 12 }, (_, hIdx) => {
    const houseSignIndex = (lagnaSignIndex + hIdx) % 12;
    const rashi = RASHIS[houseSignIndex];
    return {
      houseNumber: hIdx + 1,
      signNumber: houseSignIndex + 1,
      signIndex: houseSignIndex,
      signName: rashi.name,
      signHindi: rashi.hindi,
      signLord: rashi.lord,
      planets: []
    };
  });

  return {
    ascendant: ascendantInfo,
    lagnaRashiIndex: lagnaSignIndex,
    houses
  };
}
