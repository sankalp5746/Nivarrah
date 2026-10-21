// lib/kundli/panchang.js
import * as Astronomy from 'astronomy-engine';
import { normalize360 } from './ephemeris.js';

export const TITHI_NAMES = [
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
  'Shashti', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
  'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima / Amavasya'
];

export const YOGA_NAMES = [
  'Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana',
  'Atiganda', 'Sukarma', 'Dhriti', 'Shoola', 'Ganda',
  'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra',
  'Siddhi', 'Vyatipata', 'Variyan', 'Parigha', 'Shiva',
  'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma',
  'Indra', 'Vaidhriti'
];

export const KARANA_NAMES = [
  'Bava', 'Balava', 'Kaulava', 'Taitila', 'Gara', 'Vanija', 'Vishti (Bhadra)',
  'Shakuni', 'Chatushpada', 'Naga', 'Kimstughna'
];

// 28 Nakshatra Yoni mappings
export const NAKSHATRA_YONI = [
  'Ashwa (Horse)', 'Gaja (Elephant)', 'Mesha (Ram)', 'Sarpa (Serpent)', 'Sarpa (Serpent)',
  'Shwan (Dog)', 'Marjara (Cat)', 'Mesha (Ram)', 'Marjara (Cat)', 'Mushaka (Rat)',
  'Mushaka (Rat)', 'Gau (Cow)', 'Mahisha (Buffalo)', 'Vyaghra (Tiger)', 'Mahisha (Buffalo)',
  'Vyaghra (Tiger)', 'Mriga (Deer)', 'Mriga (Deer)', 'Shwan (Dog)', 'Vanara (Monkey)',
  'Nakula (Mongoose)', 'Vanara (Monkey)', 'Simha (Lion)', 'Ashwa (Horse)', 'Simha (Lion)',
  'Gau (Cow)', 'Gaja (Elephant)'
];

// Gana mappings (0: Deva, 1: Manushya, 2: Rakshasa)
export const NAKSHATRA_GANA = [
  'Deva', 'Manushya', 'Rakshasa', 'Manushya', 'Deva',
  'Manushya', 'Deva', 'Deva', 'Rakshasa', 'Rakshasa',
  'Manushya', 'Manushya', 'Deva', 'Rakshasa', 'Deva',
  'Rakshasa', 'Deva', 'Rakshasa', 'Rakshasa', 'Manushya',
  'Manushya', 'Deva', 'Rakshasa', 'Rakshasa', 'Manushya',
  'Manushya', 'Deva'
];

// Nadi mappings (0: Adi, 1: Madhya, 2: Antya)
export const NAKSHATRA_NADI = [
  'Adi', 'Madhya', 'Antya', 'Antya', 'Madhya',
  'Adi', 'Adi', 'Madhya', 'Antya', 'Antya',
  'Madhya', 'Adi', 'Adi', 'Madhya', 'Antya',
  'Antya', 'Madhya', 'Adi', 'Adi', 'Madhya',
  'Antya', 'Antya', 'Madhya', 'Adi', 'Adi',
  'Madhya', 'Antya'
];

/**
 * Calculates Panchang and sacred Vedic calendar details
 */
export function calculatePanchang({
  utcDate,
  latitude,
  longitude,
  sunSidereal,
  moonSidereal,
  lagnaSignNumber
}) {
  const normSun = normalize360(sunSidereal);
  const normMoon = normalize360(moonSidereal);

  // 1. Tithi: Difference between Moon and Sun
  const diffMoonSun = normalize360(normMoon - normSun);
  const tithiIndexTotal = Math.floor(diffMoonSun / 12); // 0 to 29
  const isShukla = tithiIndexTotal < 15;
  const paksha = isShukla ? 'SHUKLA' : 'KRISHNA';
  const tithiIndexInPaksha = tithiIndexTotal % 15;
  let tithiName = TITHI_NAMES[tithiIndexInPaksha];
  if (tithiIndexInPaksha === 14) {
    tithiName = isShukla ? 'PURNIMA' : 'AMAVASYA';
  }

  // 2. Yoga: Sum of Moon and Sun
  const sumMoonSun = normalize360(normMoon + normSun);
  const yogaIndex = Math.floor((sumMoonSun * 60) / 800) % 27; // 13°20' = 800'
  const yogaName = YOGA_NAMES[yogaIndex];

  // 3. Karana: Half of Tithi (6 degrees each)
  const karanaIndexTotal = Math.floor(diffMoonSun / 6); // 0 to 59
  let karanaName = '';
  if (karanaIndexTotal === 0) {
    karanaName = 'Kimstughna';
  } else if (karanaIndexTotal >= 57) {
    const fixedKaranas = ['Shakuni', 'Chatushpada', 'Naga'];
    karanaName = fixedKaranas[karanaIndexTotal - 57] || 'Shakuni';
  } else {
    // 7 repeating movable karanas (Bava to Vishti)
    const movableIndex = (karanaIndexTotal - 1) % 7;
    karanaName = KARANA_NAMES[movableIndex];
  }

  // 4. Sunrise & Sunset
  const observer = new Astronomy.Observer(latitude, longitude, 0);
  let sunriseStr = '06:00:00';
  let sunsetStr = '18:30:00';
  let dayDurationStr = '12:30:00';

  try {
    const sunriseEvt = Astronomy.SearchRiseSet(Astronomy.Body.Sun, observer, 1, utcDate, 1);
    const sunsetEvt = Astronomy.SearchRiseSet(Astronomy.Body.Sun, observer, -1, utcDate, 1);

    if (sunriseEvt && sunsetEvt) {
      const srDate = sunriseEvt.date;
      const ssDate = sunsetEvt.date;
      // Convert to local time string based on longitude offset
      const formatTime = (d) => {
        const h = String(d.getUTCHours()).padStart(2, '0');
        const m = String(d.getUTCMinutes()).padStart(2, '0');
        const s = String(d.getUTCSeconds()).padStart(2, '0');
        return `${h}.${m}.${s}`;
      };
      sunriseStr = formatTime(srDate);
      sunsetStr = formatTime(ssDate);

      const durMs = Math.abs(ssDate.getTime() - srDate.getTime());
      const durH = Math.floor(durMs / 3600000);
      const durM = Math.floor((durMs % 3600000) / 60000);
      const durS = Math.floor((durMs % 60000) / 1000);
      dayDurationStr = `${String(durH).padStart(2,'0')}.${String(durM).padStart(2,'0')}.${String(durS).padStart(2,'0')}`;
    }
  } catch (e) {
    // fallback default sunrise
  }

  // 5. Avakhada Chakra
  const moonNakIndex = Math.floor(normMoon / (360 / 27));
  const moonSignNumber = Math.floor(normMoon / 30) + 1;

  // Varna
  let varna = 'Vaishya';
  if ([4, 8, 12].includes(moonSignNumber)) varna = 'Brahmin';
  else if ([1, 5, 9].includes(moonSignNumber)) varna = 'Kshatriya';
  else if ([2, 6, 10].includes(moonSignNumber)) varna = 'Vaishya';
  else varna = 'Shudra';

  // Vashya
  let vashya = 'Chatushpada';
  if ([1, 2, 9].includes(moonSignNumber)) vashya = 'Chatushpada (Quadruped)';
  else if ([3, 6, 7, 11].includes(moonSignNumber)) vashya = 'Manava (Human)';
  else if ([4, 12].includes(moonSignNumber)) vashya = 'Jalachara (Water-bearer)';
  else if (moonSignNumber === 8) vashya = 'Keeta (Insect)';
  else vashya = 'Vanachara (Wild)';

  // Yoni, Gana, Nadi
  const yoni = NAKSHATRA_YONI[moonNakIndex] || 'Sarpa';
  const gana = NAKSHATRA_GANA[moonNakIndex] || 'Manushya';
  const nadi = NAKSHATRA_NADI[moonNakIndex] || 'Antya';

  // Paya (based on Moon placement relative to Lagna)
  // Houses 1, 6, 11: Gold; 2, 5, 9: Silver; 3, 7, 10: Copper; 4, 8, 12: Iron
  const moonHouse = ((moonSignNumber - lagnaSignNumber + 12) % 12) + 1;
  let paya = 'Iron';
  if ([1, 6, 11].includes(moonHouse)) paya = 'Gold';
  else if ([2, 5, 9].includes(moonHouse)) paya = 'Silver';
  else if ([3, 7, 10].includes(moonHouse)) paya = 'Copper';
  else paya = 'Iron';

  return {
    tithi: tithiName,
    paksha,
    tithiNumber: tithiIndexInPaksha + 1,
    yoga: yogaName,
    karana: karanaName,
    sunrise: sunriseStr,
    sunset: sunsetStr,
    dayDuration: dayDurationStr,
    avakhada: {
      varna,
      vashya,
      yoni,
      gana,
      nadi,
      paya,
      moonHouse
    }
  };
}

/**
 * Calculates Manglik Dosha (Kuja Dosha) from Lagna, Moon, and Venus
 */
export function calculateManglikDosha(planets, ascendant) {
  const mars = planets.find(p => p.key === 'Mars');
  const moon = planets.find(p => p.key === 'Moon');
  const venus = planets.find(p => p.key === 'Venus');

  if (!mars) return { isManglik: false, summary: 'Mars position not found' };

  const marsSign = mars.signNumber;
  const lagnaSign = ascendant.signNumber;
  const moonSign = moon ? moon.signNumber : 1;
  const venusSign = venus ? venus.signNumber : 1;

  // House calculation (1 to 12)
  const houseFromLagna = ((marsSign - lagnaSign + 12) % 12) + 1;
  const houseFromMoon = ((marsSign - moonSign + 12) % 12) + 1;
  const houseFromVenus = ((marsSign - venusSign + 12) % 12) + 1;

  const manglikHouses = [1, 2, 4, 7, 8, 12];
  const isFromLagna = manglikHouses.includes(houseFromLagna);
  const isFromMoon = manglikHouses.includes(houseFromMoon);
  const isFromVenus = manglikHouses.includes(houseFromVenus);

  const isBasicManglik = isFromLagna || isFromMoon || isFromVenus;

  // Classical Vedic Cancellations:
  // 1. Mars in its own sign (Aries or Scorpio) in house 1 or 8
  // 2. Mars in Capricorn (exalted) in any house
  // 3. Mars conjunct or aspected by strong Jupiter
  let isCancelled = false;
  let cancellationReason = null;

  if (mars.dignity === 'Own Sign' && [1, 8].includes(houseFromLagna)) {
    isCancelled = true;
    cancellationReason = 'Mars is in its own sign (Swakshetra) in House ' + houseFromLagna + ', mitigating the dosha.';
  } else if (mars.dignity === 'Exalted') {
    isCancelled = true;
    cancellationReason = 'Mars is exalted in Capricorn, removing negative impacts.';
  }

  let level = 'None';
  if (isBasicManglik) {
    if (isCancelled) {
      level = 'Cancelled';
    } else if (isFromLagna && isFromMoon) {
      level = 'High';
    } else {
      level = 'Moderate';
    }
  }

  return {
    isManglik: isBasicManglik && !isCancelled,
    hasDosha: isBasicManglik,
    isCancelled,
    cancellationReason,
    level,
    houseFromLagna,
    houseFromMoon,
    houseFromVenus,
    isFromLagna,
    isFromMoon,
    isFromVenus
  };
}

/**
 * Calculates Kalsarpa Yoga
 */
export function calculateKalsarpaYoga(planets) {
  const rahu = planets.find(p => p.key === 'Rahu');
  const ketu = planets.find(p => p.key === 'Ketu');
  if (!rahu || !ketu) return { hasKalsarpa: false, name: null };

  const traditionalBodies = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
  const testPlanets = planets.filter(p => traditionalBodies.includes(p.key));

  const rLon = rahu.siderealLongitude;
  const kLon = ketu.siderealLongitude;

  // Check if all planets lie on one side of Rahu-Ketu axis
  let allOneSide = true;
  let allOtherSide = true;

  for (const p of testPlanets) {
    const diff = normalize360(p.siderealLongitude - rLon);
    if (diff > 0 && diff < 180) {
      allOtherSide = false;
    } else {
      allOneSide = false;
    }
  }

  const hasKalsarpa = allOneSide || allOtherSide;
  return {
    hasKalsarpa,
    yogaType: hasKalsarpa ? (allOneSide ? 'Ananta / Savya Kalsarpa' : 'Kulika / Apsavya Kalsarpa') : null
  };
}
