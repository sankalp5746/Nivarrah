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
/*
  Traditional North Indian Kundli layout (reference image):
  
  Structure = outer rectangle + 2 corner diagonals + midpoint diamond.
  These lines naturally divide the square into 12 house compartments.
  
  House numbering (fixed positions, starting from top-center):
  
         ┌────────┬────────┐
         │ H2     │    H12 │
         │   ╲    │   ╱    │
         │    ╲   │  ╱     │
         │ H3  ╲  │ ╱  H11│
         ├──────╲─┼╱───────┤
         │ H4  ╱  │ ╲  H10│
         │    ╱   │  ╲     │
         │   ╱    │   ╲    │
         │ H5     │    H9  │
         ├────────┼────────┤
         │ H6     │    H8  │
         └────────┴────────┘
         
  Center diamond = H1 (Ascendant/Lagna)
  Bottom center diamond = H7
*/

function NorthIndianChart({ houses, lagnaRashi }) {
  const S = 500;
  const P = 20;
  const M = S / 2; // 250

  // Outer square corners
  const TL = [P, P];             // (20, 20)
  const TR = [S - P, P];         // (480, 20)
  const BL = [P, S - P];         // (20, 480)
  const BR = [S - P, S - P];     // (480, 480)

  // Midpoint vertices of the inner diamond
  const TM = [M, P];             // (250, 20)
  const MR = [S - P, M];         // (480, 250)
  const BM = [M, S - P];         // (250, 480)
  const ML = [P, M];             // (20, 250)

  // Center intersection
  const IC = [M, M];             // (250, 250)

  // Intersection points where diagonals cross the diamond edges
  const ITL = [(P + M) / 2, (P + M) / 2];             // (135, 135)
  const ITR = [(M + S - P) / 2, (P + M) / 2];         // (365, 135)
  const IBL = [(P + M) / 2, (M + S - P) / 2];         // (135, 365)
  const IBR = [(M + S - P) / 2, (M + S - P) / 2];     // (365, 365)

  // House label centers (H1 is top diamond, H4 is left diamond, H7 is bottom diamond, H10 is right diamond)
  const housePositions = [
    /* H1  - Top Diamond */           { cx: 250, cy: 135 },
    /* H2  - Top-Left Top Triangle */ { cx: 135, cy: 80 },
    /* H3  - Top-Left Side Triangle */{ cx: 65,  cy: 150 },
    /* H4  - Left Diamond */          { cx: 135, cy: 250 },
    /* H5  - Bot-Left Side Triangle */{ cx: 65,  cy: 350 },
    /* H6  - Bot-Left Bot Triangle */ { cx: 135, cy: 425 },
    /* H7  - Bottom Diamond */        { cx: 250, cy: 355 },
    /* H8  - Bot-Right Bot Triangle */{ cx: 365, cy: 425 },
    /* H9  - Bot-Right Side Triangle*/{ cx: 435, cy: 350 },
    /* H10 - Right Diamond */         { cx: 365, cy: 250 },
    /* H11 - Top-Right Side Triangle*/{ cx: 435, cy: 150 },
    /* H12 - Top-Right Top Triangle */{ cx: 365, cy: 80 },
  ];

  const strokeColor = 'var(--olive, #3d4a26)';
  const strokeW = 2;

  // Function to draw an arrow crossing a boundary with a perpendicular tick mark
  const renderFlowArrow = (cx, cy, angleDeg) => {
    const rad = (angleDeg * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);

    const length = 9;      // half length of shaft
    const tickLen = 6;     // half length of tick mark
    const headLen = 5.5;   // arrowhead length
    const headSpread = 0.55; // angle of arrowhead wings

    // Shaft endpoints
    const x1 = cx - cos * length;
    const y1 = cy - sin * length;
    const x2 = cx + cos * length;
    const y2 = cy + sin * length;

    // Perpendicular tick mark at center of shaft
    const px = -sin * tickLen;
    const py = cos * tickLen;

    // Arrowhead at the tip (x2, y2)
    const ah1x = x2 - headLen * Math.cos(rad - headSpread);
    const ah1y = y2 - headLen * Math.sin(rad - headSpread);
    const ah2x = x2 - headLen * Math.cos(rad + headSpread);
    const ah2y = y2 - headLen * Math.sin(rad + headSpread);

    return (
      <g stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.85">
        {/* Shaft */}
        <line x1={x1} y1={y1} x2={x2} y2={y2} />
        {/* Perpendicular tick */}
        <line x1={cx - px} y1={cy - py} x2={cx + px} y2={cy + py} />
        {/* Arrowhead */}
        <line x1={x2} y1={y2} x2={ah1x} y2={ah1y} />
        <line x1={x2} y1={y2} x2={ah2x} y2={ah2y} />
      </g>
    );
  };

  // 12 counter-clockwise transition arrows on boundaries between houses
  const arrows = [
    // 1. Between H1 & H2 (Line TM -> ITL): points up-left (-135°)
    { cx: (TM[0] + ITL[0]) / 2, cy: (TM[1] + ITL[1]) / 2, angle: -135 },
    // 2. Between H2 & H3 (Diagonal TL -> ITL): points down-left (135°)
    { cx: (TL[0] + ITL[0]) / 2, cy: (TL[1] + ITL[1]) / 2, angle: 135 },
    // 3. Between H3 & H4 (Line ITL -> ML): points down-right (45°)
    { cx: (ITL[0] + ML[0]) / 2, cy: (ITL[1] + ML[1]) / 2, angle: 45 },
    // 4. Between H4 & H5 (Line ML -> IBL): points down-left (135°)
    { cx: (ML[0] + IBL[0]) / 2, cy: (ML[1] + IBL[1]) / 2, angle: 135 },
    // 5. Between H5 & H6 (Diagonal BL -> IBL): points down-right (45°)
    { cx: (BL[0] + IBL[0]) / 2, cy: (BL[1] + IBL[1]) / 2, angle: 45 },
    // 6. Between H6 & H7 (Line IBL -> BM): points up-right (-45°)
    { cx: (IBL[0] + BM[0]) / 2, cy: (IBL[1] + BM[1]) / 2, angle: -45 },
    // 7. Between H7 & H8 (Line BM -> IBR): points down-right (45°)
    { cx: (BM[0] + IBR[0]) / 2, cy: (BM[1] + IBR[1]) / 2, angle: 45 },
    // 8. Between H8 & H9 (Diagonal BR -> IBR): points up-right (-45°)
    { cx: (BR[0] + IBR[0]) / 2, cy: (BR[1] + IBR[1]) / 2, angle: -45 },
    // 9. Between H9 & H10 (Line IBR -> MR): points up-left (-135°)
    { cx: (IBR[0] + MR[0]) / 2, cy: (IBR[1] + MR[1]) / 2, angle: -135 },
    // 10. Between H10 & H11 (Line MR -> ITR): points up-right (-45°)
    { cx: (MR[0] + ITR[0]) / 2, cy: (MR[1] + ITR[1]) / 2, angle: -45 },
    // 11. Between H11 & H12 (Diagonal TR -> ITR): points up-left (-135°)
    { cx: (TR[0] + ITR[0]) / 2, cy: (TR[1] + ITR[1]) / 2, angle: -135 },
    // 12. Between H12 & H1 (Line ITR -> TM): points down-left (135°)
    { cx: (ITR[0] + TM[0]) / 2, cy: (ITR[1] + TM[1]) / 2, angle: 135 },
  ];

  return (
    <svg
      viewBox={`0 0 ${S} ${S}`}
      className="ni-kundli-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ── Outer Border ── */}
      <rect
        x={P}
        y={P}
        width={S - 2 * P}
        height={S - 2 * P}
        fill="#ffffff"
        stroke={strokeColor}
        strokeWidth="2.8"
      />

      {/* ── Corner Diagonals ── */}
      <line x1={TL[0]} y1={TL[1]} x2={BR[0]} y2={BR[1]} stroke={strokeColor} strokeWidth={strokeW} />
      <line x1={TR[0]} y1={TR[1]} x2={BL[0]} y2={BL[1]} stroke={strokeColor} strokeWidth={strokeW} />

      {/* ── Inner Diamond ── */}
      <polygon
        points={`${TM[0]},${TM[1]} ${MR[0]},${MR[1]} ${BM[0]},${BM[1]} ${ML[0]},${ML[1]}`}
        fill="none"
        stroke={strokeColor}
        strokeWidth={strokeW}
      />

      {/* ── 12 Flow Arrows ── */}
      {arrows.map((a, idx) => (
        <g key={`flow-arrow-${idx}`}>
          {renderFlowArrow(a.cx, a.cy, a.angle)}
        </g>
      ))}

      {/* ── House 1 (Top Diamond): Rising Lagna Ascendant H1 ── */}
      <g textAnchor="middle">
        <text x="250" y="104" className="ni-center-label">Rising</text>
        <text x="250" y="128" className="ni-center-label">Lagna</text>
        <text x="250" y="152" className="ni-center-label-sub">Ascendant</text>
        <text x="250" y="174" className="ni-house-num" style={{ fontSize: '18px' }}>H1</text>
        {houses[0]?.length > 0 && (
          <text x="250" y="196" className="ni-planet-text">{houses[0].join(' ')}</text>
        )}
      </g>

      {/* ── Houses H2 to H12 ── */}
      {housePositions.slice(1).map((h, i) => {
        const houseIdx = i + 1; // 1 to 11 (corresponds to H2 to H12)
        const planetsInHouse = houses[houseIdx] || [];
        return (
          <g key={`house-lbl-${houseIdx}`} textAnchor="middle">
            <text
              x={h.cx}
              y={planetsInHouse.length > 0 ? h.cy - 7 : h.cy + 6}
              className="ni-house-num"
            >
              H{houseIdx + 1}
            </text>
            {planetsInHouse.length > 0 && (
              <text x={h.cx} y={h.cy + 15} className="ni-planet-text">
                {planetsInHouse.join(' ')}
              </text>
            )}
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

/* ── Tool 03 — North Indian Birth Chart Visualiser ── */
function BirthChartVisualiser() {
  const [form, setForm] = useState({ name: '', gender: 'Male', dob: '', time: '', place: '' });
  const [result, setResult] = useState(null);
  const [placeSearch, setPlaceSearch] = useState('');
  const [showPlaceDropdown, setShowPlaceDropdown] = useState(false);
  const placeRef = useRef(null);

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

  const generateChart = () => {
    const { name, dob, time, place } = form;
    if (!name.trim() || !dob || !time || !place.trim()) return;

    const [y, m, d] = dob.split('-').map(Number);
    if (!y || !m || !d) return;
    const [h, mi] = time.split(':').map(Number);
    const s = 0;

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
              <label htmlFor="ni-time">Time of Birth</label>
              <input type="time" id="ni-time" value={form.time} onChange={(e) => update('time', e.target.value)} />
            </div>

            <div className="field-wrap" ref={placeRef}>
              <label htmlFor="ni-place">Place of Birth</label>
              <div className="place-select-wrap">
                <input
                  type="text"
                  id="ni-place"
                  value={placeSearch}
                  onChange={(e) => {
                    setPlaceSearch(e.target.value);
                    update('place', e.target.value);
                    setShowPlaceDropdown(true);
                  }}
                  onFocus={() => setShowPlaceDropdown(true)}
                  placeholder="Search city… e.g. Vapi, Gujarat"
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
