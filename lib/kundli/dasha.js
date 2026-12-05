// lib/kundli/dasha.js
import { VIMSHOTTARI_LORDS } from './constants.js';
import { normalize360 } from './ephemeris.js';

/**
 * Calculates Vimshottari Dasha timeline (Mahadasha, Antardasha, Pratyantardasha)
 * @param {number} siderealMoonLong - Absolute sidereal longitude of Moon
 * @param {Date} birthDate - Local/UTC birth date
 * @returns {Object} Balance of dasha, mahadasha list, antardashas, active periods
 */
export function calculateVimshottariDasha(siderealMoonLong, birthDate) {
  const normMoon = normalize360(siderealMoonLong);

  // Each nakshatra is 13° 20' = 800 arcminutes
  const nakTotalMin = 800; // 13 * 60 + 20
  const totalMoonMin = normMoon * 60;
  const nakIndex = Math.floor(totalMoonMin / nakTotalMin); // 0 to 26
  const arcInNakMin = totalMoonMin % nakTotalMin;

  // The 9 lords cycle through the 27 nakshatras (3 cycles of 9)
  const lordIndex = nakIndex % 9;
  const birthLord = VIMSHOTTARI_LORDS[lordIndex];

  // Fraction remaining of the birth nakshatra
  const fractionRemaining = (nakTotalMin - arcInNakMin) / nakTotalMin;
  const balanceYears = fractionRemaining * birthLord.years;

  const bYears = Math.floor(balanceYears);
  const remMonths = (balanceYears - bYears) * 12;
  const bMonths = Math.floor(remMonths);
  const remDays = (remMonths - bMonths) * 30;
  const bDays = Math.round(remDays);

  const balanceText = `${birthLord.name.toUpperCase()} ${bYears} Y ${bMonths} M ${bDays} D`;

  // Start building the 120-year timeline
  // Year length in days (Julian calendar year 365.25 days / standard tropical 365.2422)
  const MS_PER_DAY = 24 * 3600 * 1000;
  const MS_PER_YEAR = 365.25 * MS_PER_DAY;

  let currentStartMs = birthDate.getTime();
  const mahadashas = [];

  // 1st Mahadasha is the birth lord with balance
  const firstMahaEndMs = currentStartMs + balanceYears * MS_PER_YEAR;
  const firstMaha = buildMahadashaEntry(birthLord, currentStartMs, firstMahaEndMs, true, birthLord.years);
  mahadashas.push(firstMaha);
  currentStartMs = firstMahaEndMs;

  // Remaining 8 Mahadashas
  for (let i = 1; i < 9; i++) {
    const nextLordIndex = (lordIndex + i) % 9;
    const lord = VIMSHOTTARI_LORDS[nextLordIndex];
    const endMs = currentStartMs + lord.years * MS_PER_YEAR;
    const maha = buildMahadashaEntry(lord, currentStartMs, endMs, false, lord.years);
    mahadashas.push(maha);
    currentStartMs = endMs;
  }

  // Find currently active period
  const nowMs = Date.now();
  let currentActive = null;

  for (const m of mahadashas) {
    if (nowMs >= m.startMs && nowMs < m.endMs) {
      let activeAntar = null;
      let activePraty = null;

      for (const a of m.antardashas) {
        if (nowMs >= a.startMs && nowMs < a.endMs) {
          activeAntar = a;
          for (const p of a.pratyantardashas) {
            if (nowMs >= p.startMs && nowMs < p.endMs) {
              activePraty = p;
              break;
            }
          }
          break;
        }
      }

      currentActive = {
        mahadasha: m.lord,
        antardasha: activeAntar ? activeAntar.lord : null,
        pratyantardasha: activePraty ? activePraty.lord : null,
        mahaStartDate: m.startDate,
        mahaEndDate: m.endDate,
        antarStartDate: activeAntar ? activeAntar.startDate : null,
        antarEndDate: activeAntar ? activeAntar.endDate : null
      };
      break;
    }
  }

  return {
    birthLord: birthLord.name,
    balanceYears,
    balanceText,
    mahadashas,
    currentActive
  };
}

function formatDate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${d}/${m}/${y}`;
}

function buildMahadashaEntry(lord, startMs, endMs, isFirst, fullYears) {
  const startDate = new Date(startMs);
  const endDate = new Date(endMs);

  // Build Antardashas (Bhuktis)
  // 9 Antardashas starting with the Mahadasha lord
  const lordIdx = VIMSHOTTARI_LORDS.findIndex(l => l.name === lord.name);
  const antardashas = [];
  const MS_PER_DAY = 24 * 3600 * 1000;
  const MS_PER_YEAR = 365.25 * MS_PER_DAY;

  // In full Mahadasha, each Antardasha has duration: fullYears * antarLord.years / 120
  let antarStartMs = startMs;

  for (let j = 0; j < 9; j++) {
    const aLordIdx = (lordIdx + j) % 9;
    const aLord = VIMSHOTTARI_LORDS[aLordIdx];

    // Standard duration of this antar period
    const antarDurationYears = (fullYears * aLord.years) / 120;
    const antarDurationMs = antarDurationYears * MS_PER_YEAR;

    // For first mahadasha at birth, we only include the portion that falls within [startMs, endMs]
    let aStart = antarStartMs;
    let aEnd = aStart + antarDurationMs;

    if (aEnd > endMs) aEnd = endMs;

    // Build Pratyantardashas
    const pratyantardashas = [];
    let pStartMs = aStart;
    for (let k = 0; k < 9; k++) {
      const pLordIdx = (aLordIdx + k) % 9;
      const pLord = VIMSHOTTARI_LORDS[pLordIdx];
      const pDurationYears = (fullYears * aLord.years * pLord.years) / (120 * 120);
      const pDurationMs = pDurationYears * MS_PER_YEAR;
      let pEnd = pStartMs + pDurationMs;
      if (pEnd > aEnd) pEnd = aEnd;

      pratyantardashas.push({
        lord: pLord.name,
        startDate: formatDate(new Date(pStartMs)),
        endDate: formatDate(new Date(pEnd)),
        startMs: pStartMs,
        endMs: pEnd
      });
      pStartMs = pEnd;
    }

    antardashas.push({
      lord: aLord.name,
      startDate: formatDate(new Date(aStart)),
      endDate: formatDate(new Date(aEnd)),
      startMs: aStart,
      endMs: aEnd,
      pratyantardashas
    });

    antarStartMs = aEnd;
    if (antarStartMs >= endMs) break;
  }

  return {
    lord: lord.name,
    years: lord.years,
    startDate: formatDate(startDate),
    endDate: formatDate(endDate),
    startMs,
    endMs,
    antardashas
  };
}
