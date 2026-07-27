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

function BirthChartVisualiser() {
  const canvasRef = useRef(null);
  const [houses, setHouses] = useState(Array(12).fill(''));

  const houseLabels = ['1st','2nd','3rd','4th','5th','6th','7th','8th','9th','10th','11th','12th'];
  const planets = ['Su','Mo','Ma','Me','Ju','Ve','Sa','Ra','Ke'];

  const handleChange = (i, val) => {
    const next = [...houses];
    next[i] = val;
    setHouses(next);
    drawChart(next);
  };

  const drawChart = (h) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, ht = canvas.height;
    ctx.clearRect(0, 0, w, ht);

    // Draw South Indian style chart
    ctx.strokeStyle = 'rgba(99,108,60,0.3)';
    ctx.lineWidth = 1;

    const cellW = w / 4, cellH = ht / 4;

    // Draw grid
    for (let r = 0; r <= 4; r++) {
      ctx.beginPath(); ctx.moveTo(0, r * cellH); ctx.lineTo(w, r * cellH); ctx.stroke();
    }
    for (let c = 0; c <= 4; c++) {
      ctx.beginPath(); ctx.moveTo(c * cellW, 0); ctx.lineTo(c * cellW, ht); ctx.stroke();
    }

    // House positions (South Indian style)
    const positions = [
      [1,0],[2,0],[3,0],[3,1],[3,2],[3,3],
      [2,3],[1,3],[0,3],[0,2],[0,1],[0,0]
    ];

    positions.forEach((pos, i) => {
      const x = pos[0] * cellW, y = pos[1] * cellH;

      // House number
      ctx.font = '9px Inter';
      ctx.fillStyle = 'rgba(99,108,60,0.4)';
      ctx.fillText(houseLabels[i], x + 4, y + 12);

      // Planet text
      if (h[i]) {
        ctx.font = 'bold 11px Inter';
        ctx.fillStyle = '#636c3c';
        ctx.fillText(h[i], x + cellW / 2 - 10, y + cellH / 2 + 4);
      }
    });

    // Mark center
    ctx.fillStyle = 'rgba(232,198,68,0.15)';
    ctx.fillRect(cellW, cellH, cellW * 2, cellH * 2);
    ctx.font = 'italic 14px Cormorant Garamond';
    ctx.fillStyle = 'rgba(99,108,60,0.35)';
    ctx.textAlign = 'center';
    ctx.fillText('Kundli', w / 2, ht / 2 + 5);
    ctx.textAlign = 'start';
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = 320;
      canvas.height = 320;
      drawChart(houses);
    }
  }, []);

  return (
    <div className="calc-card">
      <span className="calc-card-tag">Tool 03</span>
      <div className="calc-inner">
        <div>
          <h3 className="calc-h"><i className="fas fa-dharmachakra"></i> Vedic Birth Chart Visualiser</h3>
          <p className="calc-sub">Enter planetary placements to visualise a South-Indian style Kundli. This is an educational tool — for accurate chart reading, consult directly.</p>
          <div className="house-grid">
            {houseLabels.map((label, i) => (
              <div className={`z-cell${houses[i] ? ' filled' : ''}`} key={i}>
                <span className="z-cell-lbl">{label}</span>
                <input
                  value={houses[i]}
                  onChange={(e) => handleChange(i, e.target.value)}
                  placeholder="—"
                  aria-label={`${label} house planets`}
                />
              </div>
            ))}
          </div>
          <div className="planet-legend">
            {planets.map(p => <span key={p}>{p}</span>)}
          </div>
        </div>
        <div className="chart-col">
          <canvas ref={canvasRef} id="chart-canvas"></canvas>
          <div className="calc-sloka" style={{ marginTop: '18px', width: '100%' }}>
            <p>ग्रहाणां चरितं ज्ञेयम्</p>
            <cite>The movements of planets must be known</cite>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Kundli Tool (Tool 04) ── */
const RASHIS = ['Mesha (Aries)','Vrishabha (Taurus)','Mithuna (Gemini)','Karka (Cancer)','Simha (Leo)','Kanya (Virgo)','Tula (Libra)','Vrishchika (Scorpio)','Dhanu (Sagittarius)','Makara (Capricorn)','Kumbha (Aquarius)','Meena (Pisces)'];
const RASHI_HINDI = ['मेष','वृषभ','मिथुन','कर्क','सिंह','कन्या','तुला','वृश्चिक','धनु','मकर','कुम्भ','मीन'];
const NAKSHATRAS = ['Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishta','Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'];
const NAKSHATRA_LORDS = ['Ketu','Venus','Sun','Moon','Mars','Rahu','Jupiter','Saturn','Mercury','Ketu','Venus','Sun','Moon','Mars','Rahu','Jupiter','Saturn','Mercury','Ketu','Venus','Sun','Moon','Mars','Rahu','Jupiter','Saturn','Mercury'];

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
              <label>Time of Birth <span className="field-hint">(24-hour format)</span></label>
              <div className="kundli-row-3">
                <input type="number" placeholder="Hours" min="0" max="23" value={form.hrs} onChange={(e) => update('hrs', e.target.value)} />
                <input type="number" placeholder="Minutes" min="0" max="59" value={form.min} onChange={(e) => update('min', e.target.value)} />
                <input type="number" placeholder="Seconds" min="0" max="59" value={form.sec} onChange={(e) => update('sec', e.target.value)} />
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
