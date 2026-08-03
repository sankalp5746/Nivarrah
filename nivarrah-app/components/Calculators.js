'use client';
import { useState, useRef, useEffect } from 'react';

/* ── Chaldean number map ── */
const CHALDEAN = {
  A:1, B:2, C:3, D:4, E:5, F:8, G:3, H:5, I:1, J:1,
  K:2, L:3, M:4, N:5, O:7, P:8, Q:1, R:2, S:3, T:4,
  U:6, V:6, W:6, X:5, Y:1, Z:7
};

/* ── Vedic planet data ── */
const PLANET_DATA = {
  1: { planet: 'Sun (Surya)', vedic: 'सूर्य', traits: 'Leadership, authority, vitality, confidence. Natural-born leaders who shine brightly.', gem: 'Ruby (Manikya)', remedy: 'Offer water to the Sun at sunrise.' },
  2: { planet: 'Moon (Chandra)', vedic: 'चन्द्र', traits: 'Intuition, sensitivity, nurturing, emotional depth. Deeply connected to the subconscious.', gem: 'Pearl (Moti)', remedy: 'Worship Lord Shiva on Mondays.' },
  3: { planet: 'Jupiter (Guru)', vedic: 'गुरु', traits: 'Wisdom, expansion, teaching, optimism. Natural educators and spiritual seekers.', gem: 'Yellow Sapphire (Pukhraj)', remedy: 'Donate yellow items on Thursdays.' },
  4: { planet: 'Rahu (North Node)', vedic: 'राहु', traits: 'Innovation, unconventionality, sudden changes. Karmic lessons through disruption.', gem: 'Hessonite (Gomed)', remedy: 'Chant Rahu mantra on Saturdays.' },
  5: { planet: 'Mercury (Budha)', vedic: 'बुध', traits: 'Communication, intellect, versatility, adaptability. Quick-minded and eternally youthful.', gem: 'Emerald (Panna)', remedy: 'Feed green vegetables to cows on Wednesdays.' },
  6: { planet: 'Venus (Shukra)', vedic: 'शुक्र', traits: 'Love, beauty, harmony, luxury. Drawn to aesthetics and meaningful relationships.', gem: 'Diamond (Heera)', remedy: 'Offer white flowers to Goddess Lakshmi on Fridays.' },
  7: { planet: 'Ketu (South Node)', vedic: 'केतु', traits: 'Spirituality, mysticism, detachment, moksha. Deep inner wisdom and past-life connections.', gem: "Cat's Eye (Lahsuniya)", remedy: 'Donate blankets or sesame on Tuesdays.' },
  8: { planet: 'Saturn (Shani)', vedic: 'शनि', traits: 'Discipline, karma, endurance, justice. Masters of perseverance through challenges.', gem: 'Blue Sapphire (Neelam)', remedy: 'Light a sesame oil lamp on Saturdays.' },
  9: { planet: 'Mars (Mangal)', vedic: 'मंगल', traits: 'Courage, energy, passion, action. Warriors who lead with fire and determination.', gem: 'Red Coral (Moonga)', remedy: 'Offer red flowers to Lord Hanuman on Tuesdays.' },
};

function reduceToSingle(n) {
  while (n > 9) {
    n = String(n).split('').reduce((s, d) => s + parseInt(d), 0);
  }
  return n;
}

function BirthNumberCalc() {
  const [dob, setDob] = useState('');
  const [result, setResult] = useState(null);

  const calculate = () => {
    if (!dob) return;
    const digits = dob.replace(/\D/g, '');
    const sum = digits.split('').reduce((s, d) => s + parseInt(d), 0);
    const birthNum = reduceToSingle(sum);
    // Life Path = full DOB reduction
    const lifePathSum = digits.split('').reduce((s, d) => s + parseInt(d), 0);
    const lifeNum = reduceToSingle(lifePathSum);
    // Day number only
    const day = parseInt(dob.split('-')[2] || dob.split('/')[0]);
    const dayNum = reduceToSingle(day);
    setResult({ dayNum, lifeNum });
  };

  return (
    <div className="calc-card">
      <span className="calc-card-tag">Calculator 01</span>
      <div className="calc-inner">
        <div>
          <h3 className="calc-h"><i className="fas fa-calendar-day"></i> Birth Number Calculator</h3>
          <p className="calc-sub">Enter your date of birth to discover your Vedic Birth Number and Life Path Number — the two core numbers that shape your destiny.</p>
          <div className="field-wrap">
            <label htmlFor="birth-dob">Date of Birth</label>
            <input
              type="date"
              id="birth-dob"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              placeholder="DD/MM/YYYY"
            />
          </div>
          <button className="btn-primary btn-full" onClick={calculate}>
            Reveal My Numbers <i className="fas fa-arrow-right"></i>
          </button>
          <p className="calc-note">This is a simplified preview. A complete Vedic analysis covers much deeper layers. <a href="#contact">Book a full session →</a></p>

          <div className="calc-sloka">
            <p>अङ्कानां ब्रह्म रूपाणि</p>
            <cite>Numbers are the forms of Brahman</cite>
          </div>
        </div>

        <div>
          <div className={`calc-result${result ? ' show' : ''}`}>
            {result && (
              <div className="dual-result">
                <div>
                  <span className="res-label">Birth Number</span>
                  <div className="res-num">{result.dayNum}</div>
                  <span className="planet-chip">{PLANET_DATA[result.dayNum]?.planet}</span>
                  <p className="res-vedic">{PLANET_DATA[result.dayNum]?.vedic}</p>
                  <p className="res-body">{PLANET_DATA[result.dayNum]?.traits}</p>
                  <p className="res-gem">💎 {PLANET_DATA[result.dayNum]?.gem}</p>
                  <p className="res-remedy">{PLANET_DATA[result.dayNum]?.remedy}</p>
                </div>
                <div className="result-divider"></div>
                <div>
                  <span className="res-label">Life Path Number</span>
                  <div className="res-num">{result.lifeNum}</div>
                  <span className="planet-chip">{PLANET_DATA[result.lifeNum]?.planet}</span>
                  <p className="res-vedic">{PLANET_DATA[result.lifeNum]?.vedic}</p>
                  <p className="res-body">{PLANET_DATA[result.lifeNum]?.traits}</p>
                  <p className="res-gem">💎 {PLANET_DATA[result.lifeNum]?.gem}</p>
                  <p className="res-remedy">{PLANET_DATA[result.lifeNum]?.remedy}</p>
                </div>
              </div>
            )}
            {result && (
              <p className="res-cta">
                This is a glimpse. For a complete Vedic Numerology session, <a href="#contact">book your personal reading</a>.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function NameNumberCalc() {
  const [name, setName] = useState('');
  const [result, setResult] = useState(null);

  const calculate = () => {
    if (!name.trim()) return;
    const upper = name.toUpperCase().replace(/[^A-Z]/g, '');
    const sum = upper.split('').reduce((s, c) => s + (CHALDEAN[c] || 0), 0);
    const nameNum = reduceToSingle(sum);
    setResult({ nameNum, totalSum: sum });
  };

  return (
    <div className="calc-card">
      <span className="calc-card-tag">Calculator 02</span>
      <div className="calc-inner">
        <div>
          <h3 className="calc-h"><i className="fas fa-spell-check"></i> Name Number Calculator</h3>
          <p className="calc-sub">Discover the Chaldean numerological vibration of your name. In Vedic tradition, your name carries cosmic energy that influences your destiny.</p>
          <div className="field-wrap">
            <label htmlFor="name-input">Your Full Name</label>
            <input
              type="text"
              id="name-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
            />
          </div>
          <button className="btn-primary btn-full" onClick={calculate}>
            Calculate Name Number <i className="fas fa-arrow-right"></i>
          </button>

          <div className="chaldean-table">
            <div className="ch-header">Chaldean Number Chart</div>
            <div className="ch-body">
              <div className="ch-row">
                {[1,2,3,4,5,6,7,8].map(n => <span key={n}>{n}</span>)}
              </div>
              <div className="ch-row ch-letters">
                {['A I J Q Y','B K R','C G L S','D M T','E H N X','U V W','O Z','F P'].map((l,i) => (
                  <span key={i}>{l}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="calc-sloka" style={{ marginTop: '18px' }}>
            <p>नाम्नि रूपं प्रतिष्ठितम्</p>
            <cite>In the name rests the form</cite>
          </div>
        </div>

        <div>
          <div className={`calc-result${result ? ' show' : ''}`}>
            {result && (
              <>
                <span className="res-label">Name Number (Chaldean)</span>
                <div className="res-num">{result.nameNum}</div>
                <p style={{ fontSize: '0.8rem', color: 'var(--ink-soft)', marginBottom: '8px' }}>
                  Total sum: {result.totalSum} → reduced to {result.nameNum}
                </p>
                <span className="planet-chip">{PLANET_DATA[result.nameNum]?.planet}</span>
                <p className="res-vedic">{PLANET_DATA[result.nameNum]?.vedic}</p>
                <p className="res-body">{PLANET_DATA[result.nameNum]?.traits}</p>
                <p className="res-gem">💎 {PLANET_DATA[result.nameNum]?.gem}</p>
                <p className="res-cta">
                  Name vibration analysis is part of a full Vedic Numerology session. <a href="#contact">Book your reading →</a>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Shared Vedic data ── */
const RASHIS = ['Mesha (Aries)','Vrishabha (Taurus)','Mithuna (Gemini)','Karka (Cancer)','Simha (Leo)','Kanya (Virgo)','Tula (Libra)','Vrishchika (Scorpio)','Dhanu (Sagittarius)','Makara (Capricorn)','Kumbha (Aquarius)','Meena (Pisces)'];
const RASHI_HINDI = ['मेष','वृषभ','मिथुन','कर्क','सिंह','कन्या','तुला','वृश्चिक','धनु','मकर','कुम्भ','मीन'];
const NAKSHATRAS = ['Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishta','Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'];
const NAKSHATRA_LORDS = ['Ketu','Venus','Sun','Moon','Mars','Rahu','Jupiter','Saturn','Mercury','Ketu','Venus','Sun','Moon','Mars','Rahu','Jupiter','Saturn','Mercury','Ketu','Venus','Sun','Moon','Mars','Rahu','Jupiter','Saturn','Mercury'];

/* ── North Indian Diamond Chart (SVG) ── */
const NI_HOUSES = [
  /* H1  top-left outer    */ { poly: '200,15 110,110 200,110',       cx: 170, cy: 78  },
  /* H2  inner TL corner   */ { poly: '110,110 200,110 110,200',      cx: 140, cy: 140 },
  /* H3  left-upper outer  */ { poly: '15,200 110,110 110,200',       cx: 78,  cy: 170 },
  /* H4  left-lower outer  */ { poly: '15,200 110,200 110,290',       cx: 78,  cy: 230 },
  /* H5  inner BL corner   */ { poly: '110,290 110,200 200,290',      cx: 140, cy: 260 },
  /* H6  bottom-left outer */ { poly: '200,385 200,290 110,290',      cx: 170, cy: 322 },
  /* H7  bottom-right outer*/ { poly: '200,385 290,290 200,290',      cx: 230, cy: 322 },
  /* H8  inner BR corner   */ { poly: '290,290 200,290 290,200',      cx: 260, cy: 260 },
  /* H9  right-lower outer */ { poly: '385,200 290,200 290,290',      cx: 322, cy: 230 },
  /* H10 right-upper outer */ { poly: '385,200 290,110 290,200',      cx: 322, cy: 170 },
  /* H11 inner TR corner   */ { poly: '290,110 290,200 200,110',      cx: 260, cy: 140 },
  /* H12 top-right outer   */ { poly: '200,15 200,110 290,110',       cx: 230, cy: 78  },
];

function NorthIndianChart({ houses, lagnaRashi }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className="ni-kundli-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0" y="0" width="400" height="400" fill="none" />
      {NI_HOUSES.map((h, i) => (
        <polygon
          key={i}
          points={h.poly}
          className={`ni-house ${houses[i]?.length ? 'ni-house--occupied' : ''}`}
        />
      ))}
      <polygon points="200,110 290,200 200,290 110,200" className="ni-center" />
      <polygon points="200,15 385,200 200,385 15,200" fill="none" stroke="var(--olive)" strokeWidth="1.5" />
      <polygon points="110,110 290,110 290,290 110,290" fill="none" stroke="var(--olive)" strokeWidth="0.8" opacity="0.5" />
      <polygon points="200,110 290,200 200,290 110,200" fill="none" stroke="var(--olive)" strokeWidth="0.8" opacity="0.5" />
      <line x1="200" y1="15" x2="200" y2="110" stroke="var(--olive)" strokeWidth="0.8" opacity="0.5" />
      <line x1="385" y1="200" x2="290" y2="200" stroke="var(--olive)" strokeWidth="0.8" opacity="0.5" />
      <line x1="200" y1="385" x2="200" y2="290" stroke="var(--olive)" strokeWidth="0.8" opacity="0.5" />
      <line x1="15" y1="200" x2="110" y2="200" stroke="var(--olive)" strokeWidth="0.8" opacity="0.5" />
      <text x="200" y="185" textAnchor="middle" className="ni-center-label">Lagna</text>
      <text x="200" y="203" textAnchor="middle" className="ni-center-label-sub">Ascendant</text>
      <text x="200" y="220" textAnchor="middle" className="ni-center-label-hi">जन्म कुंडली</text>
      {NI_HOUSES.map((h, i) => {
        const planetsInHouse = houses[i] || [];
        const rashiIdx = (lagnaRashi + i) % 12;
        return (
          <g key={i}>
            <text x={h.cx} y={h.cy - (planetsInHouse.length ? 8 : 2)} textAnchor="middle" className="ni-house-num">H{i + 1}</text>
            <text x={h.cx} y={h.cy + (planetsInHouse.length ? 2 : 10)} textAnchor="middle" className="ni-rashi-label">{RASHI_HINDI[rashiIdx]}</text>
            {planetsInHouse.length > 0 && (
              <text x={h.cx} y={h.cy + 16} textAnchor="middle" className="ni-planet-text">{planetsInHouse.join(' ')}</text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ── Tool 03 — North Indian Birth Chart Visualiser ── */
function BirthChartVisualiser() {
  const [form, setForm] = useState({ name: '', gender: 'Male', dob: '', hrs: '', min: '', sec: '', place: '' });
  const [result, setResult] = useState(null);

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const generateChart = () => {
    const { name, dob, hrs, min, sec, place } = form;
    if (!name.trim() || !dob || !hrs || !place.trim()) return;

    const [y, m, d] = dob.split('-').map(Number);
    if (!y || !m || !d) return;
    const h = parseInt(hrs) || 0, mi = parseInt(min) || 0, s = parseInt(sec) || 0;

    const dayOfYear = Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 86400000);
    const sunLongTropical = ((dayOfYear - 80) / 365.25) * 360;
    const ayanamsa = 24.1;
    const sunLong = ((sunLongTropical - ayanamsa) % 360 + 360) % 360;

    const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d - 1524.5 + (h + mi / 60 + s / 3600) / 24;
    const moonLong = ((jd * 13.176358) % 360 + 360) % 360;

    const timeDecimal = h + mi / 60 + s / 3600;
    const lst = (sunLong + (timeDecimal - 12) * 15 + 360) % 360;
    const lagnaLong = (lst + 360) % 360;

    const lagnaRashi = Math.floor(lagnaLong / 30);
    const moonRashi = Math.floor(moonLong / 30);
    const sunRashi = Math.floor(sunLong / 30);

    const moonNakIndex = Math.floor(moonLong / (360 / 27));
    const moonNak = NAKSHATRAS[moonNakIndex];
    const nakPada = Math.floor((moonLong % (360 / 27)) / (360 / 108)) + 1;

    const marsLong = ((sunLong + 45 + (jd * 0.524) % 360) % 360 + 360) % 360;
    const mercLong = ((sunLong + (Math.sin(jd * 0.01) * 28)) % 360 + 360) % 360;
    const jupLong = ((jd * 0.0831) % 360 + 360) % 360;
    const venLong = ((sunLong + (Math.sin(jd * 0.008) * 46)) % 360 + 360) % 360;
    const satLong = ((jd * 0.0335) % 360 + 360) % 360;
    const rahuLong = ((360 - (jd * 0.0529) % 360) % 360 + 360) % 360;
    const ketuLong = (rahuLong + 180) % 360;

    const planetPositions = [
      { name: 'Su', long: sunLong }, { name: 'Mo', long: moonLong },
      { name: 'Ma', long: marsLong }, { name: 'Me', long: mercLong },
      { name: 'Ju', long: jupLong }, { name: 'Ve', long: venLong },
      { name: 'Sa', long: satLong }, { name: 'Ra', long: rahuLong },
      { name: 'Ke', long: ketuLong },
    ];

    const houses = Array(12).fill(null).map(() => []);
    planetPositions.forEach(p => {
      const houseIdx = ((Math.floor(p.long / 30) - lagnaRashi + 12) % 12);
      houses[houseIdx].push(p.name);
    });

    setResult({
      name, gender: form.gender, place,
      dob: `${d}/${m}/${y}`,
      tob: `${String(h).padStart(2,'0')}:${String(mi).padStart(2,'0')}:${String(s).padStart(2,'0')}`,
      lagnaRashi, moonRashi, sunRashi,
      moonNak, nakPada,
      nakLord: NAKSHATRA_LORDS[moonNakIndex],
      houses,
    });
  };

  return (
    <div className="calc-card">
      <span className="calc-card-tag">Tool 03</span>
      <div className="calc-inner">
        <div>
          <h3 className="calc-h"><i className="fas fa-dharmachakra"></i> North Indian Birth Chart</h3>
          <p className="calc-sub">Generate a North Indian style Vedic Birth Chart (Kundli). Enter your birth details to see your Lagna chart with planetary placements in the traditional diamond layout.</p>

          <div className="kundli-form">
            <div className="field-wrap">
              <label htmlFor="ni-name">Full Name</label>
              <input type="text" id="ni-name" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Enter your full name" />
            </div>

            <div className="field-wrap">
              <label htmlFor="ni-gender">Gender</label>
              <select id="ni-gender" className="kundli-select" value={form.gender} onChange={(e) => update('gender', e.target.value)}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div className="field-wrap">
              <label htmlFor="ni-dob">Date of Birth</label>
              <input type="date" id="ni-dob" value={form.dob} onChange={(e) => update('dob', e.target.value)} />
            </div>

            <div className="field-wrap">
              <label>Time of Birth <span className="field-hint">(24-hour format)</span></label>
              <div className="kundli-row-3">
                <input type="number" placeholder="Hrs (0–23)" min="0" max="23" value={form.hrs} onChange={(e) => update('hrs', e.target.value)} />
                <input type="number" placeholder="Min (0–59)" min="0" max="59" value={form.min} onChange={(e) => update('min', e.target.value)} />
                <input type="number" placeholder="Sec (0–59)" min="0" max="59" value={form.sec} onChange={(e) => update('sec', e.target.value)} />
              </div>
            </div>

            <div className="field-wrap">
              <label htmlFor="ni-place">Place of Birth</label>
              <input type="text" id="ni-place" value={form.place} onChange={(e) => update('place', e.target.value)} placeholder="e.g. Vapi, Gujarat" />
            </div>
          </div>

          <button className="btn-primary btn-full" onClick={generateChart}>
            Generate Birth Chart <i className="fas fa-arrow-right"></i>
          </button>

          <p className="calc-note">This is an approximate educational chart. For accurate chart reading, <a href="#contact">consult directly →</a></p>

          <div className="calc-sloka" style={{ marginTop: '18px' }}>
            <p>ग्रहाणां चरितं ज्ञेयम्</p>
            <cite>The movements of planets must be known</cite>
          </div>
        </div>

        <div className="chart-col">
          <div className={`calc-result kundli-result${result ? ' show' : ''}`}>
            {result && (
              <>
                <div className="kundli-info-grid">
                  <div className="kundli-info-item">
                    <span className="res-label">Name</span>
                    <p className="kundli-val">{result.name}</p>
                  </div>
                  <div className="kundli-info-item">
                    <span className="res-label">Date of Birth</span>
                    <p className="kundli-val">{result.dob}</p>
                  </div>
                  <div className="kundli-info-item">
                    <span className="res-label">Time of Birth</span>
                    <p className="kundli-val">{result.tob}</p>
                  </div>
                  <div className="kundli-info-item">
                    <span className="res-label">Place</span>
                    <p className="kundli-val">{result.place}</p>
                  </div>
                </div>

                <div className="ni-kundli-wrap">
                  <NorthIndianChart houses={result.houses} lagnaRashi={result.lagnaRashi} />
                </div>

                <div className="kundli-details-grid">
                  <div className="kundli-detail-chip">
                    <span className="res-label">Lagna (Ascendant)</span>
                    <span className="kundli-rashi">{RASHIS[result.lagnaRashi]}</span>
                    <span className="kundli-rashi-hi">{RASHI_HINDI[result.lagnaRashi]}</span>
                  </div>
                  <div className="kundli-detail-chip">
                    <span className="res-label">Moon Sign (Rashi)</span>
                    <span className="kundli-rashi">{RASHIS[result.moonRashi]}</span>
                    <span className="kundli-rashi-hi">{RASHI_HINDI[result.moonRashi]}</span>
                  </div>
                  <div className="kundli-detail-chip">
                    <span className="res-label">Sun Sign</span>
                    <span className="kundli-rashi">{RASHIS[result.sunRashi]}</span>
                    <span className="kundli-rashi-hi">{RASHI_HINDI[result.sunRashi]}</span>
                  </div>
                  <div className="kundli-detail-chip">
                    <span className="res-label">Nakshatra</span>
                    <span className="kundli-rashi">{result.moonNak} (Pada {result.nakPada})</span>
                    <span className="kundli-rashi-hi">Lord: {result.nakLord}</span>
                  </div>
                </div>

                <p className="res-cta">
                  This is an approximate chart. For precise planetary positions, <a href="#contact">book your personal Vedic Astrology session →</a>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Tool 04 — Janam Kundli Generator (South Indian Style) ── */
function KundliTool() {
  const [form, setForm] = useState({ name: '', gender: 'Male', day: '', month: '', year: '', hrs: '', min: '', sec: '', place: '' });
  const [result, setResult] = useState(null);
  const canvasRef = useRef(null);

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const generateKundli = () => {
    const { name, day, month, year, hrs, min, sec, place } = form;
    if (!name.trim() || !day || !month || !year || !hrs || !place.trim()) return;

    const d = parseInt(day), m = parseInt(month), y = parseInt(year);
    const h = parseInt(hrs) || 0, mi = parseInt(min) || 0, s = parseInt(sec) || 0;

    // Approximate Sun longitude (Vedic / sidereal — subtract ~24° ayanamsa)
    const dayOfYear = Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 86400000);
    const sunLongTropical = ((dayOfYear - 80) / 365.25) * 360;
    const ayanamsa = 24.1; // Lahiri approx for modern dates
    const sunLong = ((sunLongTropical - ayanamsa) % 360 + 360) % 360;

    // Approximate Moon longitude (very rough — ~13.2° per day from a reference)
    const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d - 1524.5 + (h + mi / 60 + s / 3600) / 24;
    const moonLong = ((jd * 13.176358) % 360 + 360) % 360;

    // Approximate Lagna (Ascendant) based on local sidereal time
    const timeDecimal = h + mi / 60 + s / 3600;
    const lst = (sunLong + (timeDecimal - 12) * 15 + 360) % 360;
    const lagnaLong = (lst + 360) % 360;

    const lagnaRashi = Math.floor(lagnaLong / 30);
    const moonRashi = Math.floor(moonLong / 30);
    const sunRashi = Math.floor(sunLong / 30);

    // Nakshatra calculation (each 13°20' = 13.333°)
    const moonNakIndex = Math.floor(moonLong / (360 / 27));
    const moonNak = NAKSHATRAS[moonNakIndex];
    const nakPada = Math.floor((moonLong % (360 / 27)) / (360 / 108)) + 1;

    // Approximate other planet positions (rough estimates for educational display)
    const marsLong = ((sunLong + 45 + (jd * 0.524) % 360) % 360 + 360) % 360;
    const mercLong = ((sunLong + (Math.sin(jd * 0.01) * 28)) % 360 + 360) % 360;
    const jupLong = ((jd * 0.0831) % 360 + 360) % 360;
    const venLong = ((sunLong + (Math.sin(jd * 0.008) * 46)) % 360 + 360) % 360;
    const satLong = ((jd * 0.0335) % 360 + 360) % 360;
    const rahuLong = ((360 - (jd * 0.0529) % 360) % 360 + 360) % 360;
    const ketuLong = (rahuLong + 180) % 360;

    const planetPositions = [
      { name: 'Su', long: sunLong },
      { name: 'Mo', long: moonLong },
      { name: 'Ma', long: marsLong },
      { name: 'Me', long: mercLong },
      { name: 'Ju', long: jupLong },
      { name: 'Ve', long: venLong },
      { name: 'Sa', long: satLong },
      { name: 'Ra', long: rahuLong },
      { name: 'Ke', long: ketuLong },
    ];

    // Build houses (South Indian style — Lagna in its rashi position)
    const houses = Array(12).fill(null).map(() => []);
    planetPositions.forEach(p => {
      const houseIdx = ((Math.floor(p.long / 30) - lagnaRashi + 12) % 12);
      houses[houseIdx].push(p.name);
    });

    setResult({
      name, gender: form.gender, place,
      dob: `${d}/${m}/${y}`,
      tob: `${String(h).padStart(2,'0')}:${String(mi).padStart(2,'0')}:${String(s).padStart(2,'0')}`,
      lagnaRashi, moonRashi, sunRashi,
      moonNak, nakPada,
      nakLord: NAKSHATRA_LORDS[moonNakIndex],
      houses, planetPositions,
    });

    // Draw chart
    setTimeout(() => drawKundliChart(houses, lagnaRashi), 50);
  };

  const drawKundliChart = (houses, lagnaRashi) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = 360, ht = 360;
    canvas.width = w; canvas.height = ht;
    ctx.clearRect(0, 0, w, ht);

    const cellW = w / 4, cellH = ht / 4;

    // Background
    ctx.fillStyle = 'rgba(232,198,68,0.04)';
    ctx.fillRect(0, 0, w, ht);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(99,108,60,0.25)';
    ctx.lineWidth = 1;
    for (let r = 0; r <= 4; r++) {
      ctx.beginPath(); ctx.moveTo(0, r * cellH); ctx.lineTo(w, r * cellH); ctx.stroke();
    }
    for (let c = 0; c <= 4; c++) {
      ctx.beginPath(); ctx.moveTo(c * cellW, 0); ctx.lineTo(c * cellW, ht); ctx.stroke();
    }

    // South Indian house positions (fixed rashi layout)
    const positions = [
      [1,0],[2,0],[3,0],[3,1],[3,2],[3,3],
      [2,3],[1,3],[0,3],[0,2],[0,1],[0,0]
    ];

    // Draw rashi names and planets in each house
    for (let i = 0; i < 12; i++) {
      const rashiIdx = (lagnaRashi + i) % 12;
      const pos = positions[rashiIdx];
      const x = pos[0] * cellW, y = pos[1] * cellH;

      // Rashi number
      ctx.font = '600 9px Inter';
      ctx.fillStyle = 'rgba(99,108,60,0.4)';
      ctx.textAlign = 'left';
      ctx.fillText(RASHI_HINDI[rashiIdx], x + 4, y + 13);

      // Asc marker for lagna house
      if (i === 0) {
        ctx.font = 'bold 8px Inter';
        ctx.fillStyle = '#e8c644';
        ctx.fillText('Asc', x + cellW - 24, y + 12);
      }

      // Planets in this house
      const planetsInHouse = houses[i];
      if (planetsInHouse.length > 0) {
        ctx.font = 'bold 11px Inter';
        ctx.fillStyle = '#636c3c';
        ctx.textAlign = 'center';
        const label = planetsInHouse.join(' ');
        ctx.fillText(label, x + cellW / 2, y + cellH / 2 + 4);
      }
    }

    // Center label
    ctx.fillStyle = 'rgba(232,198,68,0.12)';
    ctx.fillRect(cellW, cellH, cellW * 2, cellH * 2);
    ctx.font = 'italic 15px Cormorant Garamond';
    ctx.fillStyle = 'rgba(99,108,60,0.3)';
    ctx.textAlign = 'center';
    ctx.fillText('जन्म कुंडली', w / 2, ht / 2 - 4);
    ctx.font = 'italic 10px Inter';
    ctx.fillText('Janam Kundli', w / 2, ht / 2 + 12);
    ctx.textAlign = 'start';
  };

  return (
    <div className="calc-card">
      <span className="calc-card-tag">Tool 04</span>
      <div className="calc-inner">
        <div>
          <h3 className="calc-h"><i className="fas fa-dharmachakra"></i> Janam Kundli Generator</h3>
          <p className="calc-sub">Generate your Janam Kundli (Birth Chart) in the Vedic tradition. Enter your birth details to see your Lagna chart, Rashi, and Nakshatra — just like a traditional Jyotish reading.</p>

          <div className="kundli-form">
            <div className="field-wrap">
              <label htmlFor="kundli-name">Full Name</label>
              <input type="text" id="kundli-name" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Enter your full name" />
            </div>

            <div className="field-wrap">
              <label htmlFor="kundli-gender">Gender</label>
              <select id="kundli-gender" className="kundli-select" value={form.gender} onChange={(e) => update('gender', e.target.value)}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div className="field-wrap">
              <label>Date of Birth <span className="field-hint">(DD / MM / YYYY)</span></label>
              <div className="kundli-row-3">
                <input type="number" placeholder="Day" min="1" max="31" value={form.day} onChange={(e) => update('day', e.target.value)} />
                <input type="number" placeholder="Month" min="1" max="12" value={form.month} onChange={(e) => update('month', e.target.value)} />
                <input type="number" placeholder="Year" min="1900" max="2100" value={form.year} onChange={(e) => update('year', e.target.value)} />
              </div>
            </div>

            <div className="field-wrap">
              <label>Time of Birth <span className="field-hint">(Enter in 24-hour format)</span></label>
              <div className="kundli-row-2">
                <input type="number" placeholder="Hours (0–23)" min="0" max="23" value={form.hrs} onChange={(e) => update('hrs', e.target.value)} />
                <input type="number" placeholder="Minutes (0–59)" min="0" max="59" value={form.min} onChange={(e) => update('min', e.target.value)} />
              </div>
            </div>

            <div className="field-wrap">
              <label htmlFor="kundli-place">Place of Birth</label>
              <input type="text" id="kundli-place" value={form.place} onChange={(e) => update('place', e.target.value)} placeholder="e.g. Vapi, Gujarat" />
            </div>
          </div>

          <button className="btn-primary btn-full" onClick={generateKundli}>
            Generate Kundli <i className="fas fa-arrow-right"></i>
          </button>

          <p className="calc-note">This is an approximate educational chart. For a precise Kundli with accurate planetary positions, <a href="#contact">book a full Vedic Astrology session →</a></p>

          <div className="calc-sloka" style={{ marginTop: '18px' }}>
            <p>ज्योतिषां सूर्यो गतिः</p>
            <cite>The Sun is the soul of all movement — Rig Veda</cite>
          </div>
        </div>

        <div className="chart-col">
          <div className={`calc-result kundli-result${result ? ' show' : ''}`}>
            {result && (
              <>
                <div className="kundli-info-grid">
                  <div className="kundli-info-item">
                    <span className="res-label">Name</span>
                    <p className="kundli-val">{result.name}</p>
                  </div>
                  <div className="kundli-info-item">
                    <span className="res-label">Date of Birth</span>
                    <p className="kundli-val">{result.dob}</p>
                  </div>
                  <div className="kundli-info-item">
                    <span className="res-label">Time of Birth</span>
                    <p className="kundli-val">{result.tob}</p>
                  </div>
                  <div className="kundli-info-item">
                    <span className="res-label">Place</span>
                    <p className="kundli-val">{result.place}</p>
                  </div>
                </div>

                <div className="kundli-chart-wrap">
                  <canvas ref={canvasRef}></canvas>
                </div>

                <div className="kundli-details-grid">
                  <div className="kundli-detail-chip">
                    <span className="res-label">Lagna (Ascendant)</span>
                    <span className="kundli-rashi">{RASHIS[result.lagnaRashi]}</span>
                    <span className="kundli-rashi-hi">{RASHI_HINDI[result.lagnaRashi]}</span>
                  </div>
                  <div className="kundli-detail-chip">
                    <span className="res-label">Moon Sign (Rashi)</span>
                    <span className="kundli-rashi">{RASHIS[result.moonRashi]}</span>
                    <span className="kundli-rashi-hi">{RASHI_HINDI[result.moonRashi]}</span>
                  </div>
                  <div className="kundli-detail-chip">
                    <span className="res-label">Sun Sign</span>
                    <span className="kundli-rashi">{RASHIS[result.sunRashi]}</span>
                    <span className="kundli-rashi-hi">{RASHI_HINDI[result.sunRashi]}</span>
                  </div>
                  <div className="kundli-detail-chip">
                    <span className="res-label">Nakshatra</span>
                    <span className="kundli-rashi">{result.moonNak} (Pada {result.nakPada})</span>
                    <span className="kundli-rashi-hi">Lord: {result.nakLord}</span>
                  </div>
                </div>

                <p className="res-cta">
                  This is an approximate Kundli. For precise planetary positions and detailed Dasha analysis, <a href="#contact">book your personal Vedic Astrology session →</a>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Calculators() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.05 }
    );
    const els = sectionRef.current?.querySelectorAll('[data-reveal]');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="calculators" ref={sectionRef}>
      <div className="section-container">
        <header className="section-header" data-reveal="fade-up">
          <span className="eyebrow-tag">Sacred Tools</span>
          <h2 className="section-title">Explore Your Numbers</h2>
          <p className="section-lead">
            Begin your journey of self-discovery with these Vedic calculators. For deeper insight, book a personal session.
          </p>
        </header>

        <BirthNumberCalc />
        <NameNumberCalc />
        <BirthChartVisualiser />
        <KundliTool />
      </div>
    </section>
  );
}
