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
 * South Indian Square Grid Chart (SVG)
 * Signs are fixed clockwise in a 4x4 perimeter.
 * Pisces is top-left, Aries is top-mid-left, etc.
 * Ascendant (Lagna) is marked with an ASC diagonal badge.
 */
export default function SouthIndianChart({
  planets = [],
  lagnaSignNumber = 1,
  showDegrees = true,
  isModalView = false,
  title = ''
}) {
  const S = 480;
  const cellSize = S / 4; // 120
  const strokeColor = '#ea580c';

  // 12 Sign grid cells: [col, row], 0-indexed sign 1 to 12
  // Sign 1 (Aries): col 1, row 0
  // Sign 2 (Taurus): col 2, row 0
  // Sign 3 (Gemini): col 3, row 0
  // Sign 4 (Cancer): col 3, row 1
  // Sign 5 (Leo): col 3, row 2
  // Sign 6 (Virgo): col 3, row 3
  // Sign 7 (Libra): col 2, row 3
  // Sign 8 (Scorpio): col 1, row 3
  // Sign 9 (Sagittarius): col 0, row 3
  // Sign 10 (Capricorn): col 0, row 2
  // Sign 11 (Aquarius): col 0, row 1
  // Sign 12 (Pisces): col 0, row 0
  const signCells = {
    1:  { col: 1, row: 0, name: 'Aries' },
    2:  { col: 2, row: 0, name: 'Taurus' },
    3:  { col: 3, row: 0, name: 'Gemini' },
    4:  { col: 3, row: 1, name: 'Cancer' },
    5:  { col: 3, row: 2, name: 'Leo' },
    6:  { col: 3, row: 3, name: 'Virgo' },
    7:  { col: 2, row: 3, name: 'Libra' },
    8:  { col: 1, row: 3, name: 'Scorpio' },
    9:  { col: 0, row: 3, name: 'Sagittarius' },
    10: { col: 0, row: 2, name: 'Capricorn' },
    11: { col: 0, row: 1, name: 'Aquarius' },
    12: { col: 0, row: 0, name: 'Pisces' }
  };

  // Group planets by their signNumber (1 to 12)
  const planetsBySign = {};
  for (let s = 1; s <= 12; s++) {
    planetsBySign[s] = [];
  }
  if (Array.isArray(planets)) {
    planets.forEach(p => {
      const s = p.vargaSign || p.signNumber;
      if (s && planetsBySign[s]) {
        planetsBySign[s].push(p);
      }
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
      aria-label={title || 'South Indian Vedic Birth Chart'}
    >
      {/* Outer square */}
      <rect x="0" y="0" width={S} height={S} fill="#ffffff" stroke={strokeColor} strokeWidth="3" />

      {/* Grid lines */}
      {/* Horizontal */}
      <line x1="0" y1={cellSize} x2={S} y2={cellSize} stroke={strokeColor} strokeWidth="1.8" />
      <line x1="0" y1={cellSize * 2} x2={cellSize} y2={cellSize * 2} stroke={strokeColor} strokeWidth="1.8" />
      <line x1={cellSize * 3} y1={cellSize * 2} x2={S} y2={cellSize * 2} stroke={strokeColor} strokeWidth="1.8" />
      <line x1="0" y1={cellSize * 3} x2={S} y2={cellSize * 3} stroke={strokeColor} strokeWidth="1.8" />

      {/* Vertical */}
      <line x1={cellSize} y1="0" x2={cellSize} y2={S} stroke={strokeColor} strokeWidth="1.8" />
      <line x1={cellSize * 2} y1="0" x2={cellSize * 2} y2={cellSize} stroke={strokeColor} strokeWidth="1.8" />
      <line x1={cellSize * 2} y1={cellSize * 3} x2={cellSize * 2} y2={S} stroke={strokeColor} strokeWidth="1.8" />
      <line x1={cellSize * 3} y1="0" x2={cellSize * 3} y2={S} stroke={strokeColor} strokeWidth="1.8" />

      {/* Center 2x2 box decorative fill */}
      <rect
        x={cellSize}
        y={cellSize}
        width={cellSize * 2}
        height={cellSize * 2}
        fill="#fffdf9"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      <text
        x={S / 2}
        y={S / 2 - 12}
        textAnchor="middle"
        style={{
          fontSize: '15px',
          fontWeight: '700',
          fill: '#ea580c',
          fontFamily: 'Inter, system-ui, sans-serif'
        }}
      >
        {title || 'SOUTH INDIAN'}
      </text>
      <text
        x={S / 2}
        y={S / 2 + 12}
        textAnchor="middle"
        style={{
          fontSize: '12px',
          fontWeight: '500',
          fill: '#64748b',
          fontFamily: 'Inter, system-ui, sans-serif'
        }}
      >
        Fixed Signs (Clockwise)
      </text>

      {/* 12 Sign Boxes */}
      {Object.entries(signCells).map(([signNumStr, pos]) => {
        const signNum = parseInt(signNumStr, 10);
        const cellX = pos.col * cellSize;
        const cellY = pos.row * cellSize;
        const isLagna = signNum === lagnaSignNumber;
        const planetsInThisSign = planetsBySign[signNum] || [];

        return (
          <g key={`sign-${signNum}`}>
            {/* Lagna indicator corner slash or fill */}
            {isLagna && (
              <>
                <line
                  x1={cellX}
                  y1={cellY + 28}
                  x2={cellX + 28}
                  y2={cellY}
                  stroke="#ea580c"
                  strokeWidth="2.5"
                />
                <text
                  x={cellX + 6}
                  y={cellY + 16}
                  style={{
                    fontSize: '10px',
                    fontWeight: '800',
                    fill: '#ea580c',
                    fontFamily: 'Inter, system-ui, sans-serif'
                  }}
                >
                  ASC
                </text>
              </>
            )}

            {/* Small sign name label */}
            <text
              x={cellX + cellSize - 6}
              y={cellY + 14}
              textAnchor="end"
              style={{
                fontSize: '10px',
                fontWeight: '600',
                fill: '#94a3b8',
                fontFamily: 'Inter, system-ui, sans-serif'
              }}
            >
              {pos.name.substring(0, 3)}
            </text>

            {/* Planets list in sign */}
            <g transform={`translate(${cellX + cellSize / 2}, ${cellY + 28})`}>
              {planetsInThisSign.map((p, idx) => {
                const py = idx * 18 + 10;
                const color = PLANET_COLORS[p.abbr] || PLANET_COLORS[p.name] || '#1e293b';

                return (
                  <text
                    key={idx}
                    x="0"
                    y={py}
                    textAnchor="middle"
                    dominantBaseline="central"
                    style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
                  >
                    <tspan fill={color} fontWeight="700" fontSize="13px">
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
          </g>
        );
      })}
    </svg>
  );
}
