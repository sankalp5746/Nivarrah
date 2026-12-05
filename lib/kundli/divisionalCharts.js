// lib/kundli/divisionalCharts.js
import { RASHIS, DIVISIONAL_CHARTS } from './constants.js';

export function getD1Sign(deg) {
  return Math.floor(deg / 30) + 1; // 1 to 12
}

export function getD2Sign(deg) { // Hora
  const sign = Math.floor(deg / 30) + 1;
  const rem = deg % 30;
  const isOdd = sign % 2 === 1;
  if (isOdd) {
    return rem < 15 ? 5 : 4; // 1st half Sun (Leo=5), 2nd half Moon (Cancer=4)
  } else {
    return rem < 15 ? 4 : 5; // 1st half Moon (Cancer=4), 2nd half Sun (Leo=5)
  }
}

export function getD3Sign(deg) { // Drekkana
  const sign = Math.floor(deg / 30) + 1;
  const part = Math.floor((deg % 30) / 10);
  const shift = part * 4;
  return ((sign - 1 + shift) % 12) + 1;
}

export function getD4Sign(deg) { // Chaturthamsa
  const sign = Math.floor(deg / 30) + 1;
  const part = Math.floor((deg % 30) / 7.5);
  const shift = part * 3;
  return ((sign - 1 + shift) % 12) + 1;
}

export function getD7Sign(deg) { // Saptamamsa
  const sign = Math.floor(deg / 30) + 1;
  const part = Math.floor((deg % 30) / (30 / 7));
  const isOdd = sign % 2 === 1;
  const start = isOdd ? sign : ((sign + 6 - 1) % 12) + 1;
  return ((start - 1 + part) % 12) + 1;
}

export function getD9Sign(deg) { // Navamsa
  const sign = Math.floor(deg / 30);
  const part = Math.floor((deg % 30) / (30 / 9));
  const startByElement = [0, 9, 6, 3]; // Aries(1=0), Cap(10=9), Libra(7=6), Cancer(4=3)
  const start = startByElement[sign % 4];
  return ((start + part) % 12) + 1;
}

export function getD10Sign(deg) { // Dasamsa
  const sign = Math.floor(deg / 30) + 1;
  const part = Math.floor((deg % 30) / 3);
  const isOdd = sign % 2 === 1;
  const start = isOdd ? sign : ((sign + 8 - 1) % 12) + 1;
  return ((start - 1 + part) % 12) + 1;
}

export function getD12Sign(deg) { // Dwadasamsa
  const sign = Math.floor(deg / 30) + 1;
  const part = Math.floor((deg % 30) / 2.5);
  return ((sign - 1 + part) % 12) + 1;
}

export function getD16Sign(deg) { // Shodasamsa
  const sign = Math.floor(deg / 30) + 1;
  const part = Math.floor((deg % 30) / (30 / 16));
  let start;
  if ([1, 4, 7, 10].includes(sign)) start = 1;
  else if ([2, 5, 8, 11].includes(sign)) start = 5;
  else start = 9;
  return ((start - 1 + part) % 12) + 1;
}

export function getD20Sign(deg) { // Vimsamsa
  const sign = Math.floor(deg / 30) + 1;
  const part = Math.floor((deg % 30) / 1.5);
  let start;
  if ([1, 4, 7, 10].includes(sign)) start = 1;
  else if ([2, 5, 8, 11].includes(sign)) start = 9;
  else start = 5;
  return ((start - 1 + part) % 12) + 1;
}

export function getD24Sign(deg) { // Chaturvimsamsa
  const sign = Math.floor(deg / 30) + 1;
  const part = Math.floor((deg % 30) / (30 / 24));
  const isOdd = sign % 2 === 1;
  const start = isOdd ? 5 : 4;
  return ((start - 1 + part) % 12) + 1;
}

export function getD27Sign(deg) { // Saptavimsamsa
  const sign = Math.floor(deg / 30);
  const part = Math.floor((deg % 30) / (30 / 27));
  const startByElement = [0, 3, 6, 9];
  const start = startByElement[sign % 4] + 1;
  return ((start - 1 + part) % 12) + 1;
}

export function getD30Sign(deg) { // Trimsamsa
  const sign = Math.floor(deg / 30) + 1;
  const rem = deg % 30;
  const isOdd = sign % 2 === 1;
  if (isOdd) {
    if (rem < 5) return 1;
    if (rem < 10) return 11;
    if (rem < 18) return 9;
    if (rem < 25) return 3;
    return 7;
  } else {
    if (rem < 5) return 2;
    if (rem < 12) return 6;
    if (rem < 20) return 12;
    if (rem < 25) return 10;
    return 8;
  }
}

export function getD40Sign(deg) { // Khavedamsha
  const sign = Math.floor(deg / 30) + 1;
  const part = Math.floor((deg % 30) / 0.75);
  const isOdd = sign % 2 === 1;
  const start = isOdd ? 1 : 7;
  return ((start - 1 + part) % 12) + 1;
}

export function getD45Sign(deg) { // Akshvedamsha
  const sign = Math.floor(deg / 30) + 1;
  const part = Math.floor((deg % 30) / (30 / 45));
  let start;
  if ([1, 4, 7, 10].includes(sign)) start = 1;
  else if ([2, 5, 8, 11].includes(sign)) start = 5;
  else start = 9;
  return ((start - 1 + part) % 12) + 1;
}

export function getD60Sign(deg) { // Shashtiamsha
  const sign = Math.floor(deg / 30) + 1;
  const part = Math.floor((deg % 30) / 0.5);
  return ((sign - 1 + part) % 12) + 1;
}

const VARGA_MAPPINGS = {
  D1: getD1Sign,
  D2: getD2Sign,
  D3: getD3Sign,
  D4: getD4Sign,
  D7: getD7Sign,
  D9: getD9Sign,
  D10: getD10Sign,
  D12: getD12Sign,
  D16: getD16Sign,
  D20: getD20Sign,
  D24: getD24Sign,
  D27: getD27Sign,
  D30: getD30Sign,
  D40: getD40Sign,
  D45: getD45Sign,
  D60: getD60Sign
};

/**
 * Builds all supported divisional charts for a given set of planetary longitudes and Lagna
 * @param {Array} planets - Array of planetary objects with key, name, abbr, siderealLongitude
 * @param {Object} ascendant - Ascendant object with siderealLongitude
 * @returns {Object} Dictionary of divisional chart result models
 */
export function calculateAllDivisionalCharts(planets, ascendant) {
  const result = {};

  for (const varga of DIVISIONAL_CHARTS) {
    const vargaId = varga.id;
    const calcFn = VARGA_MAPPINGS[vargaId] || getD1Sign;

    const lagnaVargaSign = calcFn(ascendant.siderealLongitude); // 1 to 12
    const lagnaSignIndex = lagnaVargaSign - 1;

    // 12 houses for this varga
    const houses = Array.from({ length: 12 }, () => []);

    const vargaPlanets = planets.map(p => {
      const vSign = calcFn(p.siderealLongitude); // 1 to 12
      // House is relative to this varga's Lagna sign
      const houseIndex = (vSign - lagnaVargaSign + 12) % 12;
      const houseNum = houseIndex + 1;

      const planetEntry = {
        key: p.key,
        name: p.name,
        abbr: p.abbr,
        color: p.color,
        vargaSign: vSign,
        vargaSignName: RASHIS[vSign - 1].name,
        vargaHouse: houseNum,
        deg: p.degInSign,
        isRetro: p.isRetro
      };

      houses[houseIndex].push(planetEntry);
      return planetEntry;
    });

    result[vargaId] = {
      id: vargaId,
      name: varga.name,
      title: varga.title,
      lagnaRashiIndex: lagnaSignIndex,
      lagnaSignNumber: lagnaVargaSign,
      planets: vargaPlanets,
      houses: houses
    };
  }

  return result;
}
