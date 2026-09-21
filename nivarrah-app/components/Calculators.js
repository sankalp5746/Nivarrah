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

/* ── Helper to convert numbers to Unicode Superscript (e.g. 4 -> "⁰⁴") ── */
const SUPERSCRIPTS = { '0':'⁰', '1':'¹', '2':'²', '3':'³', '4':'⁴', '5':'⁵', '6':'⁶', '7':'⁷', '8':'⁸', '9':'⁹' };
function toSuperscript(val) {
  if (val == null) return '';
  const str = String(val).padStart(2, '0');
  return str.split('').map(ch => SUPERSCRIPTS[ch] || ch).join('');
}

/* ── Navamsa (D9) Rashi Calculation ── */
function getNavamsaRashi(long) {
  const rashi = Math.floor(long / 30);
  const navIndex = Math.floor((long % 30) / (30 / 9));
  const startRashiByElement = [0, 9, 6, 3]; // Fire -> Aries(0), Earth -> Cap(9), Air -> Libra(6), Water -> Cancer(3)
  const startRashi = startRashiByElement[rashi % 4];
  return (startRashi + navIndex) % 12;
}

/* ── North Indian Diamond Chart (SVG) ── */
function NorthIndianChart({ houses, lagnaRashi, showDegrees = false }) {
  const S = 450;
  const P = 14;
  const M = S / 2; // 225

  // Corner points of outer square
  const TL = [P, P];             // (14, 14)
  const TR = [S - P, P];         // (436, 14)
  const BL = [P, S - P];         // (14, 436)
  const BR = [S - P, S - P];     // (436, 436)

  // Midpoints of outer square edges
  const TM = [M, P];             // (225, 14)
  const MR = [S - P, M];         // (436, 225)
  const BM = [M, S - P];         // (225, 436)
  const ML = [P, M];             // (14, 225)

  // Vibrant Terracotta Orange stroke color matching user reference image
  const strokeColor = '#ea580c';

  // 12 House Rashi number position coordinates (calibrated for high legibility)
  const rashiPositions = [
    /* House 1  (Top Diamond) */           { x: 225, y: 195 },
    /* House 2  (Top-Left Top Triangle) */ { x: 208, y: 45 },
    /* House 3  (Top-Left Side Triangle) */{ x: 102, y: 150 },
    /* House 4  (Left Diamond) */          { x: 195, y: 225 },
    /* House 5  (Bot-Left Side Triangle) */{ x: 102, y: 300 },
    /* House 6  (Bot-Left Bot Triangle) */ { x: 208, y: 405 },
    /* House 7  (Bottom Diamond) */        { x: 225, y: 255 },
    /* House 8  (Bot-Right Bot Triangle) */{ x: 242, y: 405 },
    /* House 9  (Bot-Right Side Triangle)*/{ x: 348, y: 300 },
    /* House 10 (Right Diamond) */         { x: 255, y: 225 },
    /* House 11 (Top-Right Side Triangle)*/{ x: 348, y: 150 },
    /* House 12 (Top-Right Top Triangle) */{ x: 242, y: 45 },
  ];

  // Center coordinate for placing planets in each house (0 to 11)
  const planetCenters = [
    /* House 1  (Top Diamond) */           { cx: 225, cy: 115 },
    /* House 2  (Top-Left Top Triangle) */ { cx: 128, cy: 62 },
    /* House 3  (Top-Left Side Triangle) */{ cx: 58,  cy: 140 },
    /* House 4  (Left Diamond) */          { cx: 115, cy: 225 },
    /* House 5  (Bot-Left Side Triangle) */{ cx: 58,  cy: 310 },
    /* House 6  (Bot-Left Bot Triangle) */ { cx: 128, cy: 388 },
    /* House 7  (Bottom Diamond) */        { cx: 225, cy: 335 },
    /* House 8  (Bot-Right Bot Triangle) */{ cx: 322, cy: 388 },
    /* House 9  (Bot-Right Side Triangle)*/{ cx: 392, cy: 310 },
    /* House 10 (Right Diamond) */         { cx: 335, cy: 225 },
    /* House 11 (Top-Right Side Triangle)*/{ cx: 392, cy: 140 },
    /* House 12 (Top-Right Top Triangle) */{ cx: 322, cy: 62 },
  ];

  // High-contrast, vivid colors for each planet matching the reference image
  const PLANET_COLORS = {
    Su: '#dc2626', // Sun: Bright Red
    Mo: '#4338ca', // Moon: Deep Indigo / Violet
    Ma: '#15803d', // Mars: Dark Emerald Green
    Me: '#0284c7', // Mercury: Vibrant Ocean Blue
    Ju: '#7e22ce', // Jupiter: Royal Purple
    Ve: '#047857', // Venus: Teal Green
    Sa: '#b91c1c', // Saturn: Crimson Red
    Ra: '#881337', // Rahu: Deep Maroon
    Ke: '#b45309', // Ketu: Warm Amber/Brown
    Ur: '#c2410c', // Uranus: Terracotta
    Ne: '#1e3a8a', // Neptune: Navy Blue
    Pl: '#0f172a', // Pluto: Charcoal Black
  };

  return (
    <svg
      viewBox={`0 0 ${S} ${S}`}
      className="as-kundli-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ── Background fill for outer frame ── */}
      <rect
        x={P}
        y={P}
        width={S - 2 * P}
        height={S - 2 * P}
        fill="#ffffff"
        stroke={strokeColor}
        strokeWidth="3.2"
      />

      {/* ── Soft warm background fill for inner diamond ── */}
      <polygon
        points={`${TM[0]},${TM[1]} ${MR[0]},${MR[1]} ${BM[0]},${BM[1]} ${ML[0]},${ML[1]}`}
        fill="#fffdf9"
        stroke={strokeColor}
        strokeWidth="2.2"
      />

      {/* ── Corner Diagonals ── */}
      <line x1={TL[0]} y1={TL[1]} x2={BR[0]} y2={BR[1]} stroke={strokeColor} strokeWidth="2.2" />
      <line x1={TR[0]} y1={TR[1]} x2={BL[0]} y2={BL[1]} stroke={strokeColor} strokeWidth="2.2" />

      {/* ── 12 House Rashi Numbers ── */}
      {rashiPositions.map((pos, houseIdx) => {
        const rashiNum = ((lagnaRashi + houseIdx) % 12) + 1;
        return (
          <text
            key={`rashi-${houseIdx}`}
            x={pos.x}
            y={pos.y}
            textAnchor="middle"
            dominantBaseline="central"
            style={{
              fontSize: '16px',
              fontWeight: '700',
              fill: '#1e293b',
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            {rashiNum}
          </text>
        );
      })}

      {/* ── Planets in Each House ── */}
      {planetCenters.map((c, houseIdx) => {
        const planets = houses[houseIdx] || [];
        if (planets.length === 0) return null;

        const total = planets.length;
        const lineHeight = 19;
        const startY = c.cy - ((total - 1) * lineHeight) / 2;

        return (
          <g key={`planets-h-${houseIdx}`}>
            {planets.map((p, pIdx) => {
              const py = startY + pIdx * lineHeight;
              const planetColor = PLANET_COLORS[p.name] || '#0f172a';

              return (
                <text
                  key={pIdx}
                  x={c.cx}
                  y={py}
                  textAnchor="middle"
                  dominantBaseline="central"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}
                >
                  <tspan fill={planetColor} fontWeight="700" fontSize="16px">
                    {p.name}
                  </tspan>

                  {showDegrees && p.deg != null && (
                    <tspan fontSize="11px" fill="#c2410c" fontWeight="700">
                      {toSuperscript(p.deg)}
                    </tspan>
                  )}

                  {showDegrees && p.isRetro && (
                    <tspan fontSize="13px" fill="#dc2626" fontWeight="800">
                      *
                    </tspan>
                  )}
                </text>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

/* ── Comprehensive list of Indian cities across all States & UTs ── */
const INDIAN_CITIES = [
  // Andhra Pradesh
  'Visakhapatnam, Andhra Pradesh', 'Vijayawada, Andhra Pradesh', 'Guntur, Andhra Pradesh', 'Nellore, Andhra Pradesh',
  'Kurnool, Andhra Pradesh', 'Kakinada, Andhra Pradesh', 'Tirupati, Andhra Pradesh', 'Rajahmundry, Andhra Pradesh',
  'Kadapa, Andhra Pradesh', 'Anantapur, Andhra Pradesh', 'Vizianagaram, Andhra Pradesh', 'Eluru, Andhra Pradesh',
  'Ongole, Andhra Pradesh', 'Nandyal, Andhra Pradesh', 'Machilipatnam, Andhra Pradesh', 'Tenali, Andhra Pradesh',
  'Proddatur, Andhra Pradesh', 'Chittoor, Andhra Pradesh', 'Hindupur, Andhra Pradesh', 'Bhimavaram, Andhra Pradesh',

  // Arunachal Pradesh
  'Itanagar, Arunachal Pradesh', 'Naharlagun, Arunachal Pradesh', 'Pasighat, Arunachal Pradesh', 'Tawang, Arunachal Pradesh',
  'Ziro, Arunachal Pradesh', 'Tezu, Arunachal Pradesh', 'Along, Arunachal Pradesh', 'Bomdila, Arunachal Pradesh',

  // Assam
  'Guwahati, Assam', 'Silchar, Assam', 'Dibrugarh, Assam', 'Jorhat, Assam', 'Nagaon, Assam', 'Tinsukia, Assam',
  'Tezpur, Assam', 'Bongaigaon, Assam', 'Dhubri, Assam', 'Diphu, Assam', 'North Lakhimpur, Assam', 'Karimganj, Assam',
  'Sivasagar, Assam', 'Goalpara, Assam', 'Barpeta, Assam',

  // Bihar
  'Patna, Bihar', 'Gaya, Bihar', 'Bhagalpur, Bihar', 'Muzaffarpur, Bihar', 'Purnia, Bihar', 'Darbhanga, Bihar',
  'Bihar Sharif, Bihar', 'Arrah, Bihar', 'Begusarai, Bihar', 'Katihar, Bihar', 'Munger, Bihar', 'Chhapra, Bihar',
  'Samastipur, Bihar', 'Bettiah, Bihar', 'Sasaram, Bihar', 'Hajipur, Bihar', 'Dehri, Bihar', 'Siwan, Bihar',
  'Motihari, Bihar', 'Nawada, Bihar', 'Buxar, Bihar', 'Kishanganj, Bihar', 'Sitamarhi, Bihar',

  // Chhattisgarh
  'Raipur, Chhattisgarh', 'Bhilai, Chhattisgarh', 'Bilaspur, Chhattisgarh', 'Korba, Chhattisgarh',
  'Rajnandgaon, Chhattisgarh', 'Jagdalpur, Chhattisgarh', 'Ambikapur, Chhattisgarh', 'Durg, Chhattisgarh',
  'Dhamtari, Chhattisgarh', 'Raigarh, Chhattisgarh', 'Chirmiri, Chhattisgarh', 'Mahasamund, Chhattisgarh',

  // Goa
  'Panaji, Goa', 'Margao, Goa', 'Vasco da Gama, Goa', 'Mapusa, Goa', 'Ponda, Goa', 'Bicholim, Goa',

  // Gujarat
  'Ahmedabad, Gujarat', 'Surat, Gujarat', 'Vadodara, Gujarat', 'Rajkot, Gujarat', 'Bhavnagar, Gujarat',
  'Jamnagar, Gujarat', 'Junagadh, Gujarat', 'Gandhinagar, Gujarat', 'Nadiad, Gujarat', 'Gandhidham, Gujarat',
  'Anand, Gujarat', 'Morbi, Gujarat', 'Mehsana, Gujarat', 'Surendranagar, Gujarat', 'Patan, Gujarat',
  'Amreli, Gujarat', 'Palanpur, Gujarat', 'Vapi, Gujarat', 'Navsari, Gujarat', 'Bharuch, Gujarat',
  'Porbandar, Gujarat', 'Godhra, Gujarat', 'Bhuj, Gujarat', 'Ankleshwar, Gujarat', 'Botad, Gujarat',
  'Veraval, Gujarat', 'Dahod, Gujarat', 'Valsad, Gujarat', 'Gondal, Gujarat', 'Vyara, Gujarat',

  // Haryana
  'Faridabad, Haryana', 'Gurgaon (Gurugram), Haryana', 'Panipat, Haryana', 'Ambala, Haryana', 'Yamunanagar, Haryana',
  'Rohtak, Haryana', 'Hisar, Haryana', 'Karnal, Haryana', 'Sonipat, Haryana', 'Panchkula, Haryana',
  'Bhiwani, Haryana', 'Sirsa, Haryana', 'Bahadurgarh, Haryana', 'Jind, Haryana', 'Thanesar, Haryana',
  'Rewari, Haryana', 'Kaithal, Haryana', 'Palwal, Haryana',

  // Himachal Pradesh
  'Shimla, Himachal Pradesh', 'Dharamshala, Himachal Pradesh', 'Solan, Himachal Pradesh', 'Mandi, Himachal Pradesh',
  'Bilaspur, Himachal Pradesh', 'Kullu, Himachal Pradesh', 'Hamirpur, Himachal Pradesh', 'Una, Himachal Pradesh',
  'Palampur, Himachal Pradesh', 'Baddi, Himachal Pradesh', 'Chamba, Himachal Pradesh', 'Manali, Himachal Pradesh',

  // Jharkhand
  'Ranchi, Jharkhand', 'Jamshedpur, Jharkhand', 'Dhanbad, Jharkhand', 'Bokaro, Jharkhand', 'Deoghar, Jharkhand',
  'Hazaribagh, Jharkhand', 'Giridih, Jharkhand', 'Ramgarh, Jharkhand', 'Medininagar, Jharkhand', 'Chirkunda, Jharkhand',

  // Karnataka
  'Bangalore (Bengaluru), Karnataka', 'Mysore (Mysuru), Karnataka', 'Hubli-Dharwad, Karnataka', 'Mangalore (Mangaluru), Karnataka',
  'Belgaum (Belagavi), Karnataka', 'Gulbarga (Kalaburagi), Karnataka', 'Davanagere, Karnataka', 'Bellary (Ballari), Karnataka',
  'Shimoga (Shivamogga), Karnataka', 'Tumkur (Tumakuru), Karnataka', 'Bijapur (Vijayapura), Karnataka', 'Raichur, Karnataka',
  'Bidar, Karnataka', 'Hospet (Hosapete), Karnataka', 'Hassan, Karnataka', 'Gadag, Karnataka', 'Udupi, Karnataka',
  'Kolar, Karnataka', 'Mandya, Karnataka', 'Chikmagalur, Karnataka',

  // Kerala
  'Trivandrum (Thiruvananthapuram), Kerala', 'Kochi (Cochin), Kerala', 'Kozhikode (Calicut), Kerala', 'Kollam, Kerala',
  'Thrissur, Kerala', 'Kannur, Kerala', 'Alappuzha (Alleppey), Kerala', 'Kottayam, Kerala', 'Palakkad, Kerala',
  'Manjeri, Kerala', 'Thalassery, Kerala', 'Ponnani, Kerala', 'Malappuram, Kerala', 'Kasaragod, Kerala',

  // Madhya Pradesh
  'Bhopal, Madhya Pradesh', 'Indore, Madhya Pradesh', 'Jabalpur, Madhya Pradesh', 'Gwalior, Madhya Pradesh',
  'Ujjain, Madhya Pradesh', 'Sagar, Madhya Pradesh', 'Dewas, Madhya Pradesh', 'Satna, Madhya Pradesh',
  'Ratlam, Madhya Pradesh', 'Rewa, Madhya Pradesh', 'Katni, Madhya Pradesh', 'Singrauli, Madhya Pradesh',
  'Burhanpur, Madhya Pradesh', 'Khandwa, Madhya Pradesh', 'Bhind, Madhya Pradesh', 'Chhindwara, Madhya Pradesh',
  'Guna, Madhya Pradesh', 'Shivpuri, Madhya Pradesh', 'Vidisha, Madhya Pradesh', 'Chhatarpur, Madhya Pradesh',
  'Damoh, Madhya Pradesh', 'Mandsaur, Madhya Pradesh', 'Khargone, Madhya Pradesh', 'Neemuch, Madhya Pradesh',

  // Maharashtra
  'Mumbai, Maharashtra', 'Pune, Maharashtra', 'Nagpur, Maharashtra', 'Thane, Maharashtra',
  'Pimpri-Chinchwad, Maharashtra', 'Nashik, Maharashtra', 'Kalyan-Dombivli, Maharashtra', 'Vasai-Virar, Maharashtra',
  'Chhatrapati Sambhaji Nagar (Aurangabad), Maharashtra', 'Navi Mumbai, Maharashtra', 'Solapur, Maharashtra',
  'Mira-Bhayandar, Maharashtra', 'Bhiwandi, Maharashtra', 'Amravati, Maharashtra', 'Nanded, Maharashtra',
  'Kolhapur, Maharashtra', 'Ulhasnagar, Maharashtra', 'Sangli, Maharashtra', 'Malegaon, Maharashtra',
  'Jalgaon, Maharashtra', 'Akola, Maharashtra', 'Latur, Maharashtra', 'Dhule, Maharashtra',
  'Ahilya Nagar (Ahmednagar), Maharashtra', 'Chandrapur, Maharashtra', 'Parbhani, Maharashtra',
  'Ichalkaranji, Maharashtra', 'Jalna, Maharashtra', 'Ambarnath, Maharashtra', 'Bhusawal, Maharashtra',
  'Panvel, Maharashtra', 'Badlapur, Maharashtra', 'Beed, Maharashtra', 'Gondia, Maharashtra',
  'Satara, Maharashtra', 'Yavatmal, Maharashtra', 'Dharashiv (Osmanabad), Maharashtra', 'Nandurbar, Maharashtra',
  'Wardha, Maharashtra', 'Palghar, Maharashtra', 'Ratnagiri, Maharashtra', 'Sindhudurg, Maharashtra',

  // Manipur, Meghalaya, Mizoram, Nagaland
  'Imphal, Manipur', 'Churachandpur, Manipur', 'Shillong, Meghalaya', 'Tura, Meghalaya',
  'Aizawl, Mizoram', 'Lunglei, Mizoram', 'Kohima, Nagaland', 'Dimapur, Nagaland', 'Mokokchung, Nagaland',

  // Odisha
  'Bhubaneswar, Odisha', 'Cuttack, Odisha', 'Rourkela, Odisha', 'Berhampur, Odisha', 'Sambalpur, Odisha',
  'Puri, Odisha', 'Balasore, Odisha', 'Bhadrak, Odisha', 'Baripada, Odisha', 'Jharsuguda, Odisha',

  // Punjab
  'Ludhiana, Punjab', 'Amritsar, Punjab', 'Jalandhar, Punjab', 'Patiala, Punjab', 'Bathinda, Punjab',
  'Mohali (SAS Nagar), Punjab', 'Hoshiarpur, Punjab', 'Batala, Punjab', 'Pathankot, Punjab', 'Moga, Punjab',
  'Abohar, Punjab', 'Khanna, Punjab', 'Phagwara, Punjab', 'Muktsar, Punjab', 'Barnala, Punjab',
  'Firozpur, Punjab', 'Kapurthala, Punjab',

  // Rajasthan
  'Jaipur, Rajasthan', 'Jodhpur, Rajasthan', 'Kota, Rajasthan', 'Bikaner, Rajasthan', 'Ajmer, Rajasthan',
  'Udaipur, Rajasthan', 'Bhilwara, Rajasthan', 'Alwar, Rajasthan', 'Bharatpur, Rajasthan', 'Sikar, Rajasthan',
  'Pali, Rajasthan', 'Sri Ganganagar, Rajasthan', 'Jhunjhunu, Rajasthan', 'Hanumangarh, Rajasthan',
  'Beawar, Rajasthan', 'Chittorgarh, Rajasthan', 'Kishangarh, Rajasthan', 'Tonk, Rajasthan',
  'Sawai Madhopur, Rajasthan', 'Nagaur, Rajasthan', 'Dholpur, Rajasthan', 'Churu, Rajasthan',
  'Bundi, Rajasthan', 'Barmer, Rajasthan', 'Jaisalmer, Rajasthan',

  // Sikkim, Tripura
  'Gangtok, Sikkim', 'Agartala, Tripura', 'Udaipur, Tripura', 'Dharmanagar, Tripura',

  // Tamil Nadu
  'Chennai, Tamil Nadu', 'Coimbatore, Tamil Nadu', 'Madurai, Tamil Nadu', 'Tiruchirappalli (Trichy), Tamil Nadu',
  'Salem, Tamil Nadu', 'Tiruppur, Tamil Nadu', 'Erode, Tamil Nadu', 'Vellore, Tamil Nadu',
  'Tirunelveli, Tamil Nadu', 'Thoothukudi (Tuticorin), Tamil Nadu', 'Dindigul, Tamil Nadu', 'Thanjavur, Tamil Nadu',
  'Ranipet, Tamil Nadu', 'Sivakasi, Tamil Nadu', 'Karur, Tamil Nadu', 'Udhagamandalam (Ooty), Tamil Nadu',
  'Hosur, Tamil Nadu', 'Nagercoil, Tamil Nadu', 'Kanchipuram, Tamil Nadu', 'Karaikudi, Tamil Nadu',
  'Neyveli, Tamil Nadu', 'Cuddalore, Tamil Nadu', 'Kumbakonam, Tamil Nadu', 'Tiruvannamalai, Tamil Nadu',

  // Telangana
  'Hyderabad, Telangana', 'Warangal, Telangana', 'Nizamabad, Telangana', 'Khammam, Telangana',
  'Karimnagar, Telangana', 'Ramagundam, Telangana', 'Mahbubnagar, Telangana', 'Nalgonda, Telangana',
  'Adilabad, Telangana', 'Suryapet, Telangana', 'Siddipet, Telangana',

  // Uttar Pradesh
  'Lucknow, Uttar Pradesh', 'Kanpur, Uttar Pradesh', 'Ghaziabad, Uttar Pradesh', 'Agra, Uttar Pradesh',
  'Varanasi, Uttar Pradesh', 'Meerut, Uttar Pradesh', 'Prayagraj (Allahabad), Uttar Pradesh', 'Bareilly, Uttar Pradesh',
  'Aligarh, Uttar Pradesh', 'Moradabad, Uttar Pradesh', 'Saharanpur, Uttar Pradesh', 'Gorakhpur, Uttar Pradesh',
  'Noida, Uttar Pradesh', 'Firozabad, Uttar Pradesh', 'Jhansi, Uttar Pradesh', 'Muzaffarnagar, Uttar Pradesh',
  'Mathura, Uttar Pradesh', 'Budaun, Uttar Pradesh', 'Rampur, Uttar Pradesh', 'Shahjahanpur, Uttar Pradesh',
  'Farrukhabad, Uttar Pradesh', 'Ayodhya, Uttar Pradesh', 'Mau, Uttar Pradesh', 'Hapur, Uttar Pradesh',
  'Greater Noida, Uttar Pradesh', 'Etawah, Uttar Pradesh', 'Mirzapur, Uttar Pradesh', 'Bulandshahr, Uttar Pradesh',
  'Sambhal, Uttar Pradesh', 'Amroha, Uttar Pradesh', 'Hardoi, Uttar Pradesh', 'Fatehpur, Uttar Pradesh',
  'Raebareli, Uttar Pradesh', 'Orai, Uttar Pradesh', 'Sitapur, Uttar Pradesh', 'Bahraich, Uttar Pradesh',
  'Unnao, Uttar Pradesh', 'Jaunpur, Uttar Pradesh', 'Lakhimpur, Uttar Pradesh', 'Hathras, Uttar Pradesh',
  'Banda, Uttar Pradesh', 'Pilibhit, Uttar Pradesh', 'Basti, Uttar Pradesh', 'Ghazipur, Uttar Pradesh', 'Gonda, Uttar Pradesh',

  // Uttarakhand
  'Dehradun, Uttarakhand', 'Haridwar, Uttarakhand', 'Roorkee, Uttarakhand', 'Haldwani, Uttarakhand',
  'Rudrapur, Uttarakhand', 'Kashipur, Uttarakhand', 'Rishikesh, Uttarakhand', 'Nainital, Uttarakhand',

  // West Bengal
  'Kolkata, West Bengal', 'Howrah, West Bengal', 'Asansol, West Bengal', 'Siliguri, West Bengal',
  'Durgapur, West Bengal', 'Bardhaman, West Bengal', 'Malda, West Bengal', 'Baharampur, West Bengal',
  'Habra, West Bengal', 'Kharagpur, West Bengal', 'Shantipur, West Bengal', 'Dankuni, West Bengal',
  'Haldia, West Bengal', 'Raiganj, West Bengal', 'Krishnanagar, West Bengal', 'Nabadwip, West Bengal',
  'Midnapore, West Bengal', 'Jalpaiguri, West Bengal', 'Balurghat, West Bengal', 'Bankura, West Bengal',

  // Union Territories
  'Port Blair, Andaman and Nicobar Islands', 'Chandigarh, Chandigarh', 'Daman, Daman and Diu',
  'Diu, Daman and Diu', 'Silvassa, Dadra and Nagar Haveli', 'Delhi, Delhi', 'New Delhi, Delhi',
  'Srinagar, Jammu and Kashmir', 'Jammu, Jammu and Kashmir', 'Anantnag, Jammu and Kashmir',
  'Baramulla, Jammu and Kashmir', 'Udhampur, Jammu and Kashmir', 'Kathua, Jammu and Kashmir',
  'Leh, Ladakh', 'Kargil, Ladakh', 'Kavaratti, Lakshadweep', 'Puducherry, Puducherry', 'Karaikal, Puducherry'
];

/* ── Tool 03 — North Indian Birth Chart Visualiser (AstroSage-style) ── */
function BirthChartVisualiser() {
  const [form, setForm] = useState({ name: '', gender: 'Male', dob: '', hrs: '', min: '', sec: '', place: '' });
  const [result, setResult] = useState(null);
  const [placeSearch, setPlaceSearch] = useState('');
  const [showPlaceDropdown, setShowPlaceDropdown] = useState(false);
  const placeRef = useRef(null);

  const [modalChart, setModalChart] = useState(null);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setModalChart(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (placeRef.current && !placeRef.current.contains(e.target)) {
        setShowPlaceDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCities = INDIAN_CITIES.filter(city =>
    city.toLowerCase().includes(placeSearch.toLowerCase())
  );

  // Set current time
  const setNow = () => {
    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
    update('dob', todayStr);
    update('hrs', String(now.getHours()));
    update('min', String(now.getMinutes()));
    update('sec', String(now.getSeconds()));
  };

  const generateChart = () => {
    const { name, dob, hrs, min, sec, place } = form;
    if (!name.trim() || !dob || !place.trim()) return;

    const [y, m, d] = dob.split('-').map(Number);
    if (!y || !m || !d) return;
    const h = parseInt(hrs) || 0;
    const mi = parseInt(min) || 0;
    const s = parseInt(sec) || 0;

    const dayOfYear = Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 86400000);
    const sunLongTropical = ((dayOfYear - 80) / 365.25) * 360;
    const ayanamsa = 24.1;
    const sunLong = ((sunLongTropical - ayanamsa) % 360 + 360) % 360;

    const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d - 1524.5 + (h + mi / 60 + s / 3600) / 24;
    const moonLong = ((jd * 13.176358) % 360 + 360) % 360;

    const timeDecimal = h + mi / 60 + s / 3600;
    const lst = (sunLong + (timeDecimal - 12) * 15 + 360) % 360;
    const lagnaLong = (lst + 360) % 360;

    const marsLong = ((sunLong + 45 + (jd * 0.524) % 360) % 360 + 360) % 360;
    const mercLong = ((sunLong + (Math.sin(jd * 0.01) * 28)) % 360 + 360) % 360;
    const jupLong = ((jd * 0.0831) % 360 + 360) % 360;
    const venLong = ((sunLong + (Math.sin(jd * 0.008) * 46)) % 360 + 360) % 360;
    const satLong = ((jd * 0.0335) % 360 + 360) % 360;
    const rahuLong = ((360 - (jd * 0.0529) % 360) % 360 + 360) % 360;
    const ketuLong = (rahuLong + 180) % 360;
    const uranusLong = ((jd * 0.0117) % 360 + 360) % 360;
    const neptuneLong = ((jd * 0.006) % 360 + 360) % 360;
    const plutoLong = ((jd * 0.004) % 360 + 360) % 360;

    const lagnaRashi = Math.floor(lagnaLong / 30);
    const navamsaLagnaRashi = getNavamsaRashi(lagnaLong);
    const moonRashi = Math.floor(moonLong / 30);
    const sunRashi = Math.floor(sunLong / 30);

    const moonNakIndex = Math.floor(moonLong / (360 / 27));
    const moonNak = NAKSHATRAS[moonNakIndex];
    const nakPada = Math.floor((moonLong % (360 / 27)) / (360 / 108)) + 1;

    const planetList = [
      { name: 'Su', long: sunLong, isRetro: false },
      { name: 'Mo', long: moonLong, isRetro: false },
      { name: 'Ma', long: marsLong, isRetro: false },
      { name: 'Me', long: mercLong, isRetro: Math.sin(jd * 0.01) < -0.3 },
      { name: 'Ju', long: jupLong, isRetro: false },
      { name: 'Ve', long: venLong, isRetro: Math.sin(jd * 0.008) < -0.5 },
      { name: 'Sa', long: satLong, isRetro: true },
      { name: 'Ra', long: rahuLong, isRetro: true },
      { name: 'Ke', long: ketuLong, isRetro: true },
      { name: 'Ur', long: uranusLong, isRetro: true },
      { name: 'Ne', long: neptuneLong, isRetro: true },
      { name: 'Pl', long: plutoLong, isRetro: true },
    ];

    const lagnaHouses = Array(12).fill(null).map(() => []);
    const navamsaHouses = Array(12).fill(null).map(() => []);

    planetList.forEach(p => {
      const pRashi = Math.floor(p.long / 30);
      const houseIdx = (pRashi - lagnaRashi + 12) % 12;
      const deg = Math.floor(p.long % 30);

      lagnaHouses[houseIdx].push({
        name: p.name,
        deg: deg,
        isRetro: p.isRetro
      });

      const pNavRashi = getNavamsaRashi(p.long);
      const navHouseIdx = (pNavRashi - navamsaLagnaRashi + 12) % 12;

      navamsaHouses[navHouseIdx].push({
        name: p.name,
        deg: deg,
        isRetro: p.isRetro
      });
    });

    setResult({
      name, gender: form.gender, place,
      dob: `${d}/${m}/${y}`,
      tob: `${String(h).padStart(2,'0')}:${String(mi).padStart(2,'0')}:${String(s).padStart(2,'0')}`,
      lagnaRashi, navamsaLagnaRashi, moonRashi, sunRashi,
      moonNak, nakPada,
      nakLord: NAKSHATRA_LORDS[moonNakIndex],
      lagnaHouses, navamsaHouses,
    });
  };

  return (
    <div className="calc-card kundli-calc-card">
      <span className="calc-card-tag">Tool 03</span>
      <div className="calc-inner kundli-calc-inner">
        <div>
          <h3 className="calc-h"><i className="fas fa-dharmachakra"></i> North Indian Birth Chart</h3>
          <p className="calc-sub">Generate a North Indian style Vedic Birth Chart (Kundli). Enter your birth details to see your Lagna chart with planetary placements in the traditional diamond layout.</p>

          {/* ── AstroSage-style Kundli Form ── */}
          <div className="as-kundli-section">
            <h4 className="as-kundli-title">Get Your Kundli by Date of Birth</h4>

            <fieldset className="as-kundli-fieldset">
              {/* Row 1: Name + Gender */}
              <div className="as-row-name-gender">
                <div className="as-field as-field-name">
                  <label htmlFor="as-name">Name</label>
                  <input
                    type="text"
                    id="as-name"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Name"
                  />
                </div>
                <div className="as-field as-field-gender">
                  <label>Gender</label>
                  <div className="as-gender-toggle">
                    <button
                      type="button"
                      className={`as-gender-btn${form.gender === 'Male' ? ' active' : ''}`}
                      onClick={() => update('gender', 'Male')}
                    >
                      Male
                    </button>
                    <button
                      type="button"
                      className={`as-gender-btn${form.gender === 'Female' ? ' active' : ''}`}
                      onClick={() => update('gender', 'Female')}
                    >
                      Female
                    </button>
                  </div>
                </div>
              </div>

              {/* Row 2: Date of Birth — Calendar picker */}
              <div className="as-field as-field-full">
                <label htmlFor="as-dob">Date of Birth</label>
                <input
                  type="date"
                  id="as-dob"
                  value={form.dob}
                  onChange={(e) => update('dob', e.target.value)}
                />
              </div>

              {/* Row 3: Time of Birth — Hrs / Min / Sec */}
              <div className="as-row-3">
                <div className="as-field">
                  <label htmlFor="as-hrs">Hrs</label>
                  <input
                    type="number"
                    id="as-hrs"
                    min="0"
                    max="23"
                    value={form.hrs}
                    onChange={(e) => update('hrs', e.target.value)}
                    placeholder="Hours"
                  />
                </div>
                <div className="as-field">
                  <label htmlFor="as-min">Min</label>
                  <input
                    type="number"
                    id="as-min"
                    min="0"
                    max="59"
                    value={form.min}
                    onChange={(e) => update('min', e.target.value)}
                    placeholder="Minute"
                  />
                </div>
                <div className="as-field">
                  <label htmlFor="as-sec">Sec</label>
                  <input
                    type="number"
                    id="as-sec"
                    min="0"
                    max="59"
                    value={form.sec}
                    onChange={(e) => update('sec', e.target.value)}
                    placeholder="Second"
                  />
                </div>
              </div>

              {/* Row 4: Place of Birth */}
              <div className="as-field as-field-full" ref={placeRef}>
                <label htmlFor="as-place">Place of Birth</label>
                <div className="place-select-wrap">
                  <input
                    type="text"
                    id="as-place"
                    value={placeSearch}
                    onChange={(e) => {
                      setPlaceSearch(e.target.value);
                      update('place', e.target.value);
                      setShowPlaceDropdown(true);
                    }}
                    onFocus={() => setShowPlaceDropdown(true)}
                    placeholder="Place of Birth"
                    autoComplete="off"
                  />
                  {showPlaceDropdown && (
                    <ul className="place-dropdown">
                      {filteredCities.length > 0 ? filteredCities.map((city, idx) => (
                        <li
                          key={idx}
                          className={`place-option${form.place === city ? ' selected' : ''}`}
                          onClick={() => {
                            update('place', city);
                            setPlaceSearch(city);
                            setShowPlaceDropdown(false);
                          }}
                        >
                          {city}
                        </li>
                      )) : (
                        <li className="place-option place-no-match">No matching city found</li>
                      )}
                    </ul>
                  )}
                </div>
              </div>

              {/* Row 5: Action controls */}
              <div className="as-action-row">
                <span className="as-action-hint">
                  <i className="fas fa-clock"></i> 24-hr format
                </span>
                <button type="button" className="as-action-btn" onClick={setNow}>
                  <i className="fas fa-crosshairs"></i> NOW
                </button>
              </div>
            </fieldset>

            {/* Submit Button */}
            <button className="as-show-kundli-btn" onClick={generateChart}>
              SHOW KUNDLI
            </button>
          </div>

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

                {/* ── Kundli & Planetary Position Card (Clickable Full Screen) ── */}
                <div className="as-kundli-display-card">
                  <div className="as-kundli-card-header">
                    <div className="as-header-title-wrap">
                      <h3>Kundli &amp; Planetary Position</h3>
                      <span className="as-fullscreen-global-hint">
                        <i className="fas fa-search-plus"></i> Click any chart to view in full screen
                      </span>
                    </div>
                  </div>
                  <div className="as-kundli-charts-flex">
                    <div className="as-chart-box">
                      <div className="as-chart-box-header">
                        <h5 className="as-chart-box-title">Lagna Chart</h5>
                        <span className="as-chart-click-hint"><i className="fas fa-expand-alt"></i> Full Screen</span>
                      </div>
                      <div
                        className="as-chart-svg-wrap"
                        onClick={() => setModalChart({
                          title: 'Lagna Chart',
                          houses: result.lagnaHouses,
                          lagnaRashi: result.lagnaRashi,
                          showDegrees: true
                        })}
                        title="Click to view Lagna Chart in full screen"
                      >
                        <span className="as-svg-top-hint">
                          <i className="fas fa-expand-arrows-alt"></i> Click chart to view in full screen
                        </span>
                        <NorthIndianChart
                          houses={result.lagnaHouses}
                          lagnaRashi={result.lagnaRashi}
                          showDegrees={true}
                        />
                      </div>
                    </div>
                    <div className="as-chart-box">
                      <div className="as-chart-box-header">
                        <h5 className="as-chart-box-title">Navamsa Chart</h5>
                        <span className="as-chart-click-hint"><i className="fas fa-expand-alt"></i> Full Screen</span>
                      </div>
                      <div
                        className="as-chart-svg-wrap"
                        onClick={() => setModalChart({
                          title: 'Navamsa Chart',
                          houses: result.navamsaHouses,
                          lagnaRashi: result.navamsaLagnaRashi,
                          showDegrees: false
                        })}
                        title="Click to view Navamsa Chart in full screen"
                      >
                        <span className="as-svg-top-hint">
                          <i className="fas fa-expand-arrows-alt"></i> Click chart to view in full screen
                        </span>
                        <NorthIndianChart
                          houses={result.navamsaHouses}
                          lagnaRashi={result.navamsaLagnaRashi}
                          showDegrees={false}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="kundli-details-grid" style={{ marginTop: '16px' }}>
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

      {/* ── FULL SCREEN KUNDLI MODAL ── */}
      {modalChart && (
        <div className="as-modal-backdrop" onClick={() => setModalChart(null)}>
          <div className="as-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="as-modal-header">
              <div className="as-modal-header-text">
                <span className="as-modal-badge">Vedic Astrology Chart Visualiser</span>
                <h4>{modalChart.title}</h4>
              </div>
              <button
                type="button"
                className="as-modal-close-btn"
                onClick={() => setModalChart(null)}
                title="Close Full Screen View"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="as-modal-body">
              <NorthIndianChart
                houses={modalChart.houses}
                lagnaRashi={modalChart.lagnaRashi}
                showDegrees={modalChart.showDegrees}
                isModalView={true}
              />
            </div>
            <div className="as-modal-footer">
              <span><i className="fas fa-info-circle"></i> Click outside or press ESC to close full screen view</span>
            </div>
          </div>
        </div>
      )}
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
      </div>
    </section>
  );
}
