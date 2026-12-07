// lib/kundli/timezone.js

/**
 * Normalizes input local birth date and time into UTC Date object and Julian Day
 * @param {Object} input - { year, month, day, hrs, min, sec, timezone, dst }
 * @returns {Object} - { utcDate, julianDay, lmtString, localCorrectionString, isLeapYear }
 */
export function normalizeBirthInstant({
  year,
  month,
  day,
  hrs = 0,
  min = 0,
  sec = 0,
  timezone = 5.5,
  dst = 0,
  longitude = 77.2090
}) {
  const y = parseInt(year, 10);
  const m = parseInt(month, 10);
  const d = parseInt(day, 10);
  const h = parseInt(hrs, 10) || 0;
  const mi = parseInt(min, 10) || 0;
  const s = parseInt(sec, 10) || 0;
  const tz = parseFloat(timezone) || 0;
  const dstOffset = parseFloat(dst) || 0;

  // Effective timezone offset including DST
  const totalOffsetHours = tz + dstOffset;

  // Convert local wall-clock time to decimal hours
  const localDecimalHours = h + mi / 60 + s / 3600;

  // UTC instant calculation
  // Local time = UTC + offset  =>  UTC = Local time - offset
  const utcDecimalHours = localDecimalHours - totalOffsetHours;

  // Create UTC date accurately
  const utcDate = new Date(Date.UTC(y, m - 1, d, 0, 0, 0));
  utcDate.setUTCMilliseconds(Math.round(utcDecimalHours * 3600 * 1000));

  // Compute Julian Day (Astronomical formula)
  // For astronomical calculation from UTC date
  const utYear = utcDate.getUTCFullYear();
  const utMonth = utcDate.getUTCMonth() + 1;
  const utDay = utcDate.getUTCDate();
  const utH = utcDate.getUTCHours();
  const utM = utcDate.getUTCMinutes();
  const utS = utcDate.getUTCSeconds() + utcDate.getUTCMilliseconds() / 1000;

  let Y = utYear;
  let M = utMonth;
  if (M <= 2) {
    Y -= 1;
    M += 12;
  }
  const A = Math.floor(Y / 100);
  const B = 2 - A + Math.floor(A / 4);
  const dayFraction = (utH + utM / 60 + utS / 3600) / 24;
  const julianDay = Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + utDay + B - 1524.5 + dayFraction;

  // Local Mean Time (LMT) calculation:
  // Standard meridian = tz * 15 degrees.
  // Difference in degrees = longitude - standard meridian.
  // Time difference in minutes = difference * 4 minutes.
  const stdMeridian = tz * 15;
  const degreeDiff = longitude - stdMeridian;
  const lmtDiffMinutes = degreeDiff * 4; // minutes to add to standard time

  let lmtTotalSeconds = (h * 3600 + mi * 60 + s) + Math.round(lmtDiffMinutes * 60);
  lmtTotalSeconds = (lmtTotalSeconds % 86400 + 86400) % 86400;

  const lmtH = Math.floor(lmtTotalSeconds / 3600);
  const lmtM = Math.floor((lmtTotalSeconds % 3600) / 60);
  const lmtS = Math.floor(lmtTotalSeconds % 60);
  const lmtString = `${String(lmtH).padStart(2, '0')}:${String(lmtM).padStart(2, '0')}:${String(lmtS).padStart(2, '0')}`;

  const absDiffSeconds = Math.abs(Math.round(lmtDiffMinutes * 60));
  const diffH = Math.floor(absDiffSeconds / 3600);
  const diffM = Math.floor((absDiffSeconds % 3600) / 60);
  const diffS = Math.floor(absDiffSeconds % 60);
  const localCorrectionString = `${degreeDiff < 0 ? '-' : '+'}${String(diffH).padStart(2,'0')}.${String(diffM).padStart(2,'0')}.${String(diffS).padStart(2,'0')}`;

  return {
    utcDate,
    julianDay,
    lmtString,
    localCorrectionString,
    effectiveOffset: totalOffsetHours,
    isLeapYear: (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0
  };
}
