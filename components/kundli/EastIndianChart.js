'use client';
import React from 'react';

// Converts degrees number to superscript
const SUPERSCRIPTS = { '0':'⁰', '1':'¹', '2':'²', '3':'³', '4':'⁴', '5':'⁵', '6':'⁶', '7':'⁷', '8':'⁸', '9':'⁹' };
function toSuperscript(val) {
  if (val == null) return '';
  const str = String(val).padStart(2, '0');
  return str.split('').map(ch => SUPERSCRIPTS[ch] || ch).join('');
}

/**
 * East Indian Traditional Vedic Birth Chart (SVG)
 * Fixed counter-clockwise sign layout with central diamond & triangles.
 */
export default function EastIndianChart({
  planets = [],
  lagnaSignNumber = 1,
  showDegrees = true,
  isModalView = false,
  title = ''
}) {
  const S = 480;
  const P = 14;
  const M = S / 2; // 240
  const strokeColor = '#ea580c';

  const TL = [P, P];
  const TR = [S - P, P];
  const BL = [P, S - P];
  const BR = [S - P, S - P];

  const TM = [M, P];
  const MR = [S - P, M];
  const BM = [M, S - P];
  const ML = [P, M];

  // Center coordinate for 12 fixed signs in East Indian layout (1=Aries ... 12=Pisces)
  const signCenters = {
    1:  { cx: M, cy: 120, name: 'Aries' },          // Top diamond
    2:  { cx: 135, cy: 65, name: 'Taurus' },        // Top-left top triangle
    3:  { cx: 62, cy: 150, name: 'Gemini' },        // Top-left side triangle
    4:  { cx: 120, cy: M, name: 'Cancer' },         // Left diamond
    5:  { cx: 62, cy: 330, name: 'Leo' },           // Bot-left side triangle
    6:  { cx: 135, cy: 415, name: 'Virgo' },        // Bot-left bot triangle
    7:  { cx: M, cy: 360, name: 'Libra' },          // Bottom diamond
    8:  { cx: S - 135, cy: 415, name: 'Scorpio' },  // Bot-right bot triangle
    9:  { cx: S - 62, cy: 330, name: 'Sagittarius' },// Bot-right side triangle
    10: { cx: S - 120, cy: M, name: 'Capricorn' },  // Right diamond
    11: { cx: S - 62, cy: 150, name: 'Aquarius' },  // Top-right side triangle
    12: { cx: S - 135, cy: 65, name: 'Pisces' }     // Top-right top triangle
  };

  const planetsBySign = {};
  for (let s = 1; s <= 12; s++) planetsBySign[s] = [];
  if (Array.isArray(planets)) {
    planets.forEach(p => {
      const s = p.vargaSign || p.signNumber;
      if (s && planetsBySign[s]) planetsBySign[s].push(p);
    });
  }

  const PLANET_COLORS = {
    Su: '#dc2626',
    Mo: '#4338ca',
    Ma: '#15803d',
    Me: '#0284c7',
    Ju: '#7e22ce',
    Ve: '#047857',
    Sa: '#b91c1c',
    Ra: '#881337',
    Ke: '#b45309',
    Ur: '#c2410c',
    Ne: '#1e3a8a',
    Pl: '#0f172a',
    Asc: '#0f172a'
  };

  return (
    <svg
      viewBox={`0 0 ${S} ${S}`}
      className={`as-kundli-svg ${isModalView ? 'modal-svg' : ''}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title || 'East Indian Vedic Birth Chart'}
    >
      {/* Outer square */}
      <rect x={P} y={P} width={S - 2 * P} height={S - 2 * P} fill="#ffffff" stroke={strokeColor} strokeWidth="3.2" />

      {/* Inner diamond */}
      <polygon
        points={`${TM[0]},${TM[1]} ${MR[0]},${MR[1]} ${BM[0]},${BM[1]} ${ML[0]},${ML[1]}`}
        fill="#fffdf9"
        stroke={strokeColor}
        strokeWidth="2.4"
      />

      {/* Diagonals */}
      <line x1={TL[0]} y1={TL[1]} x2={BR[0]} y2={BR[1]} stroke={strokeColor} strokeWidth="2.2" />
      <line x1={TR[0]} y1={TR[1]} x2={BL[0]} y2={BL[1]} stroke={strokeColor} strokeWidth="2.2" />

      {/* Signs and planets */}
      {Object.entries(signCenters).map(([signNumStr, pos]) => {
        const signNum = parseInt(signNumStr, 10);
        const isLagna = signNum === lagnaSignNumber;
        const planetsInThisSign = planetsBySign[signNum] || [];

        const totalItems = planetsInThisSign.length + (isLagna ? 1 : 0);
        const lineHeight = 18;
        const startY = pos.cy - ((totalItems - 1) * lineHeight) / 2;

        return (
          <g key={`east-sign-${signNum}`}>
            {/* Sign identifier */}
            <text
              x={pos.cx}
              y={pos.cy - 24}
              textAnchor="middle"
              style={{
                fontSize: '11px',
                fontWeight: '700',
                fill: '#94a3b8',
                fontFamily: 'Inter, system-ui, sans-serif'
              }}
            >
              {pos.name.substring(0, 3)}
            </text>

            {/* Ascendant tag if in this sign */}
            {isLagna && (
              <text
                x={pos.cx}
                y={startY}
                textAnchor="middle"
                dominantBaseline="central"
                style={{
                  fontSize: '13px',
                  fontWeight: '800',
                  fill: '#ea580c',
                  fontFamily: 'Inter, system-ui, sans-serif'
                }}
              >
                ASC [Lagna]
              </text>
            )}

            {/* Planets */}
            {planetsInThisSign.map((p, pIdx) => {
              const py = startY + (isLagna ? pIdx + 1 : pIdx) * lineHeight;
              const color = PLANET_COLORS[p.abbr] || PLANET_COLORS[p.name] || '#1e293b';

              return (
                <text
                  key={pIdx}
                  x={pos.cx}
                  y={py}
                  textAnchor="middle"
                  dominantBaseline="central"
                  style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
                >
                  <tspan fill={color} fontWeight="700" fontSize="14px">
                    {p.abbr || p.name}
                  </tspan>

                  {showDegrees && p.deg != null && (
                    <tspan fontSize="10px" fill="#ea580c" fontWeight="600">
                      {toSuperscript(p.deg)}
                    </tspan>
                  )}

                  {showDegrees && p.isRetro && (
                    <tspan fontSize="12px" fill="#dc2626" fontWeight="800">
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
