// lib/kundli/constants.js

export const RASHIS = [
  { id: 1, name: 'Aries', sanskrit: 'Mesha', hindi: 'मेष', lord: 'Mars', element: 'Fire', nature: 'Movable' },
  { id: 2, name: 'Taurus', sanskrit: 'Vrishabha', hindi: 'वृषभ', lord: 'Venus', element: 'Earth', nature: 'Fixed' },
  { id: 3, name: 'Gemini', sanskrit: 'Mithuna', hindi: 'मिथुन', lord: 'Mercury', element: 'Air', nature: 'Dual' },
  { id: 4, name: 'Cancer', sanskrit: 'Karka', hindi: 'कर्क', lord: 'Moon', element: 'Water', nature: 'Movable' },
  { id: 5, name: 'Leo', sanskrit: 'Simha', hindi: 'सिंह', lord: 'Sun', element: 'Fire', nature: 'Fixed' },
  { id: 6, name: 'Virgo', sanskrit: 'Kanya', hindi: 'कन्या', lord: 'Mercury', element: 'Earth', nature: 'Dual' },
  { id: 7, name: 'Libra', sanskrit: 'Tula', hindi: 'तुला', lord: 'Venus', element: 'Air', nature: 'Movable' },
  { id: 8, name: 'Scorpio', sanskrit: 'Vrishchika', hindi: 'वृश्चिक', lord: 'Mars', element: 'Water', nature: 'Fixed' },
  { id: 9, name: 'Sagittarius', sanskrit: 'Dhanu', hindi: 'धनु', lord: 'Jupiter', element: 'Fire', nature: 'Dual' },
  { id: 10, name: 'Capricorn', sanskrit: 'Makara', hindi: 'मकर', lord: 'Saturn', element: 'Earth', nature: 'Movable' },
  { id: 11, name: 'Aquarius', sanskrit: 'Kumbha', hindi: 'कुम्भ', lord: 'Saturn', element: 'Air', nature: 'Fixed' },
  { id: 12, name: 'Pisces', sanskrit: 'Meena', hindi: 'मीन', lord: 'Jupiter', element: 'Water', nature: 'Dual' }
];

export const NAKSHATRAS = [
  { id: 1, name: 'Ashwini', hindi: 'अश्विनी', lord: 'Ketu', dashaYears: 7, deity: 'Ashwini Kumaras' },
  { id: 2, name: 'Bharani', hindi: 'भरणी', lord: 'Venus', dashaYears: 20, deity: 'Yama' },
  { id: 3, name: 'Krittika', hindi: 'कृत्तिका', lord: 'Sun', dashaYears: 6, deity: 'Agni' },
  { id: 4, name: 'Rohini', hindi: 'रोहिणी', lord: 'Moon', dashaYears: 10, deity: 'Brahma' },
  { id: 5, name: 'Mrigashira', hindi: 'मृगशिरा', lord: 'Mars', dashaYears: 7, deity: 'Soma' },
  { id: 6, name: 'Ardra', hindi: 'आर्द्रा', lord: 'Rahu', dashaYears: 18, deity: 'Rudra' },
  { id: 7, name: 'Punarvasu', hindi: 'पुनर्वसु', lord: 'Jupiter', dashaYears: 16, deity: 'Aditi' },
  { id: 8, name: 'Pushya', hindi: 'पुष्य', lord: 'Saturn', dashaYears: 19, deity: 'Brihaspati' },
  { id: 9, name: 'Ashlesha', hindi: 'आश्लेषा', lord: 'Mercury', dashaYears: 17, deity: 'Sarpa' },
  { id: 10, name: 'Magha', hindi: 'मघा', lord: 'Ketu', dashaYears: 7, deity: 'Pitris' },
  { id: 11, name: 'Purva Phalguni', hindi: 'पूर्वाफाल्गुनी', lord: 'Venus', dashaYears: 20, deity: 'Bhaga' },
  { id: 12, name: 'Uttara Phalguni', hindi: 'उत्तराफाल्गुनी', lord: 'Sun', dashaYears: 6, deity: 'Aryaman' },
  { id: 13, name: 'Hasta', hindi: 'हस्त', lord: 'Moon', dashaYears: 10, deity: 'Savitr' },
  { id: 14, name: 'Chitra', hindi: 'चित्रा', lord: 'Mars', dashaYears: 7, deity: 'Vishwakarma' },
  { id: 15, name: 'Swati', hindi: 'स्वाति', lord: 'Rahu', dashaYears: 18, deity: 'Vayu' },
  { id: 16, name: 'Vishakha', hindi: 'विशाखा', lord: 'Jupiter', dashaYears: 16, deity: 'Indragni' },
  { id: 17, name: 'Anuradha', hindi: 'अनुराधा', lord: 'Saturn', dashaYears: 19, deity: 'Mitra' },
  { id: 18, name: 'Jyeshtha', hindi: 'ज्येष्ठा', lord: 'Mercury', dashaYears: 17, deity: 'Indra' },
  { id: 19, name: 'Mula', hindi: 'मूल', lord: 'Ketu', dashaYears: 7, deity: 'Nirriti' },
  { id: 20, name: 'Purva Ashadha', hindi: 'पूर्वाषाढ़ा', lord: 'Venus', dashaYears: 20, deity: 'Apas' },
  { id: 21, name: 'Uttara Ashadha', hindi: 'उत्तराषाढ़ा', lord: 'Sun', dashaYears: 6, deity: 'Vishvedevas' },
  { id: 22, name: 'Shravana', hindi: 'श्रवण', lord: 'Moon', dashaYears: 10, deity: 'Vishnu' },
  { id: 23, name: 'Dhanishta', hindi: 'धनिष्ठा', lord: 'Mars', dashaYears: 7, deity: 'Vasus' },
  { id: 24, name: 'Shatabhisha', hindi: 'शतभिषा', lord: 'Rahu', dashaYears: 18, deity: 'Varuna' },
  { id: 25, name: 'Purva Bhadrapada', hindi: 'पूर्वभाद्रपदा', lord: 'Jupiter', dashaYears: 16, deity: 'Aja Ekapada' },
  { id: 26, name: 'Uttara Bhadrapada', hindi: 'उत्तरभाद्रपदा', lord: 'Saturn', dashaYears: 19, deity: 'Ahir Budhnya' },
  { id: 27, name: 'Revati', hindi: 'रेवती', lord: 'Mercury', dashaYears: 17, deity: 'Pushan' }
];

export const VIMSHOTTARI_LORDS = [
  { name: 'Ketu', years: 7 },
  { name: 'Venus', years: 20 },
  { name: 'Sun', years: 6 },
  { name: 'Moon', years: 10 },
  { name: 'Mars', years: 7 },
  { name: 'Rahu', years: 18 },
  { name: 'Jupiter', years: 16 },
  { name: 'Saturn', years: 19 },
  { name: 'Mercury', years: 17 }
];

export const PLANETS = {
  Asc: { key: 'Asc', name: 'Ascendant', vedic: 'लग्न', abbr: 'Asc', color: '#1e293b' },
  Sun: { key: 'Sun', name: 'Sun', vedic: 'सूर्य', abbr: 'Su', color: '#dc2626' },
  Moon: { key: 'Moon', name: 'Moon', vedic: 'चन्द्र', abbr: 'Mo', color: '#4338ca' },
  Mars: { key: 'Mars', name: 'Mars', vedic: 'मंगल', abbr: 'Ma', color: '#15803d' },
  Mercury: { key: 'Mercury', name: 'Mercury', vedic: 'बुध', abbr: 'Me', color: '#0284c7' },
  Jupiter: { key: 'Jupiter', name: 'Jupiter', vedic: 'गुरु', abbr: 'Ju', color: '#7e22ce' },
  Venus: { key: 'Venus', name: 'Venus', vedic: 'शुक्र', abbr: 'Ve', color: '#047857' },
  Saturn: { key: 'Saturn', name: 'Saturn', vedic: 'शनि', abbr: 'Sa', color: '#b91c1c' },
  Rahu: { key: 'Rahu', name: 'Rahu', vedic: 'राहु', abbr: 'Ra', color: '#881337' },
  Ketu: { key: 'Ketu', name: 'Ketu', vedic: 'केतु', abbr: 'Ke', color: '#b45309' },
  Uranus: { key: 'Uranus', name: 'Uranus', vedic: 'अरुण', abbr: 'Ur', color: '#c2410c' },
  Neptune: { key: 'Neptune', name: 'Neptune', vedic: 'वरुण', abbr: 'Ne', color: '#1e3a8a' },
  Pluto: { key: 'Pluto', name: 'Pluto', vedic: 'यम', abbr: 'Pl', color: '#0f172a' }
};

export const AYANAMSA_OPTIONS = [
  { id: 0, code: 'lahiri', name: 'N.C. Lahiri (Chitrapaksha)' },
  { id: 1, code: 'kp_new', name: 'K.P. New' },
  { id: 2, code: 'kp_old', name: 'K.P. Old' },
  { id: 3, code: 'raman', name: 'B.V. Raman' },
  { id: 4, code: 'khullar', name: 'K.P. Khullar' },
  { id: 5, code: 'sayan', name: 'Sayan (Tropical / Western)' }
];

export const CHART_STYLES = [
  { id: 0, code: 'north', name: 'North Indian (Diamond Layout)' },
  { id: 1, code: 'south', name: 'South Indian (Square Grid Layout)' },
  { id: 2, code: 'east', name: 'East Indian (Sunburst Layout)' }
];

export const DIVISIONAL_CHARTS = [
  { id: 'D1', name: 'D1 — Rashi / Lagna', title: 'Birth Chart (Physical Self & Destiny)' },
  { id: 'D9', name: 'D9 — Navamsa', title: 'Dharma, Marriage & Destiny Strength' },
  { id: 'D2', name: 'D2 — Hora', title: 'Wealth & Material Prosperity' },
  { id: 'D3', name: 'D3 — Drekkana', title: 'Siblings, Courage & Energy' },
  { id: 'D4', name: 'D4 — Chaturthamsa', title: 'Property, Home & Fortune' },
  { id: 'D7', name: 'D7 — Saptamamsa', title: 'Children, Progeny & Legacy' },
  { id: 'D10', name: 'D10 — Dasamsa', title: 'Career, Profession & Status' },
  { id: 'D12', name: 'D12 — Dwadasamsa', title: 'Parents & Ancestral Heritage' },
  { id: 'D16', name: 'D16 — Shodasamsa', title: 'Conveyances, Luxuries & Happiness' },
  { id: 'D20', name: 'D20 — Vimsamsa', title: 'Spiritual Pursuits & Devotion' },
  { id: 'D24', name: 'D24 — Chaturvimsamsa', title: 'Higher Knowledge & Learning' },
  { id: 'D27', name: 'D27 — Saptavimsamsa', title: 'Inherent Strength & Stamina' },
  { id: 'D30', name: 'D30 — Trimsamsa', title: 'Misfortunes, Evils & Arishta' },
  { id: 'D60', name: 'D60 — Shashtiamsa', title: 'Past Life Karma & Micro Placements' }
];

// Planet dignity boundaries in Vedic astrology
// Exaltation (Uchcha) and Debilitation (Neecha) signs and deep degrees
export const PLANET_DIGNITIES = {
  Sun: { own: [5], exalted: 1, exaltedDeg: 10, debilitated: 7, debDeg: 10, friends: [2, 9, 12, 4], enemies: [10, 11, 2, 7] },
  Moon: { own: [4], exalted: 2, exaltedDeg: 3, debilitated: 8, debDeg: 3, friends: [5, 3, 6], enemies: [] },
  Mars: { own: [1, 8], exalted: 10, exaltedDeg: 28, debilitated: 4, debDeg: 28, friends: [5, 4, 9, 12], enemies: [3, 6] },
  Mercury: { own: [3, 6], exalted: 6, exaltedDeg: 15, debilitated: 12, debDeg: 15, friends: [5, 7, 2], enemies: [4] },
  Jupiter: { own: [9, 12], exalted: 4, exaltedDeg: 5, debilitated: 10, debDeg: 5, friends: [5, 4, 1, 8], enemies: [3, 6, 2, 7] },
  Venus: { own: [2, 7], exalted: 12, exaltedDeg: 27, debilitated: 6, debDeg: 27, friends: [3, 6, 10, 11], enemies: [5, 4] },
  Saturn: { own: [10, 11], exalted: 7, exaltedDeg: 20, debilitated: 1, debDeg: 20, friends: [3, 6, 2, 7], enemies: [5, 4, 1, 8] },
  Rahu: { own: [11], exalted: 2, exaltedDeg: 15, debilitated: 8, debDeg: 15, friends: [2, 7, 10, 11], enemies: [5, 4, 1, 8] },
  Ketu: { own: [8], exalted: 8, exaltedDeg: 15, debilitated: 2, debDeg: 15, friends: [1, 8, 9, 12], enemies: [3, 6, 2, 7] }
};
