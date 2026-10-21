'use client';
import React from 'react';

// Converts degrees number to superscript (e.g. 18 -> "¹⁸")
const SUPERSCRIPTS = { '0':'⁰', '1':'¹', '2':'²', '3':'³', '4':'⁴', '5':'⁵', '6':'⁶', '7':'⁷', '8':'⁸', '9':'⁹' };
function toSuperscript(val) {
  if (val == null) return '';
  const str = String(val).padStart(2, '0');
  return str.split('').map(ch => SUPERSCRIPTS[ch] || ch).join('');
}

/**
 * North Indian Diamond Chart (SVG)
 * Fixed houses: House 1 is always the top central diamond.
 * Signs rotate according to Lagna sign number (1 to 12).
 */
export default function NorthIndianChart({
  houses,
  lagnaSignNumber = 1,
  showDegrees = true,
  isModalView = false,
  title = ''
}) {
  const S = 480;
  const P = 14;
  const M = S / 2; // 240

  // Corner points
  const TL = [P, P];
  const TR = [S - P, P];
  const BL = [P, S - P];
  const BR = [S - P, S - P];

  // Midpoints of outer square edges
  const TM = [M, P];
  const MR = [S - P, M];
  const BM = [M, S - P];
  const ML = [P, M];

  const strokeColor = '#ea580c'; // Terracotta sacred orange

  // 12 House Rashi number position coordinates
  const rashiPositions = [
    /* House 1  (Top Diamond) */           { x: M, y: M - 30 },
    /* House 2  (Top-Left Top Triangle) */ { x: M - 18, y: 45 },
    /* House 3  (Top-Left Side Triangle) */{ x: 105, y: 155 },
    /* House 4  (Left Diamond) */          { x: M - 32, y: M },
    /* House 5  (Bot-Left Side Triangle) */{ x: 105, y: 325 },
    /* House 6  (Bot-Left Bot Triangle) */ { x: M - 18, y: S - 45 },
    /* House 7  (Bottom Diamond) */        { x: M, y: M + 32 },
    /* House 8  (Bot-Right Bot Triangle) */{ x: M + 18, y: S - 45 },
    /* House 9  (Bot-Right Side Triangle)*/{ x: S - 105, y: 325 },
    /* House 10 (Right Diamond) */         { x: M + 32, y: M },
    /* House 11 (Top-Right Side Triangle)*/{ x: S - 105, y: 155 },
    /* House 12 (Top-Right Top Triangle) */{ x: M + 18, y: 45 },
  ];

  // Center coordinate for placing planets in each house (0 to 11)
  const planetCenters = [
    /* House 1  (Top Diamond) */           { cx: M, cy: 120 },
    /* House 2  (Top-Left Top Triangle) */ { cx: 135, cy: 65 },
    /* House 3  (Top-Left Side Triangle) */{ cx: 62, cy: 150 },
    /* House 4  (Left Diamond) */          { cx: 120, cy: M },
    /* House 5  (Bot-Left Side Triangle) */{ cx: 62, cy: 330 },
    /* House 6  (Bot-Left Bot Triangle) */ { cx: 135, cy: 415 },
    /* House 7  (Bottom Diamond) */        { cx: M, cy: 360 },
    /* House 8  (Bot-Right Bot Triangle) */{ cx: S - 135, cy: 415 },
    /* House 9  (Bot-Right Side Triangle)*/{ cx: S - 62, cy: 330 },
    /* House 10 (Right Diamond) */         { cx: S - 120, cy: M },
    /* House 11 (Top-Right Side Triangle)*/{ cx: S - 62, cy: 150 },
    /* House 12 (Top-Right Top Triangle) */{ cx: S - 135, cy: 65 },
  ];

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
      aria-label={title || 'North Indian Vedic Birth Chart'}
    >
      {/* Outer frame */}
      <rect
        x={P}
        y={P}
        width={S - 2 * P}
        height={S - 2 * P}
        fill="#ffffff"
        stroke={strokeColor}
        strokeWidth="3.2"
      />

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

      {/* 12 House Rashi Numbers */}
      {rashiPositions.map((pos, houseIdx) => {
        const rashiNum = ((lagnaSignNumber - 1 + houseIdx) % 12) + 1;
        return (
          <text
            key={`rashi-${houseIdx}`}
            x={pos.x}
            y={pos.y}
            textAnchor="middle"
            dominantBaseline="central"
            style={{
              fontSize: '15px',
              fontWeight: '700',
              fill: '#64748b',
              fontFamily: 'Inter, system-ui, sans-serif'
            }}
          >
            {rashiNum}
          </text>
        );
      })}

      {/* Planets in each house */}
      {planetCenters.map((c, houseIdx) => {
        const planetsInHouse = houses ? houses[houseIdx] || [] : [];
        if (!planetsInHouse || planetsInHouse.length === 0) return null;

        const total = planetsInHouse.length;
        const lineHeight = 19;
        const startY = c.cy - ((total - 1) * lineHeight) / 2;

        return (
          <g key={`planets-h-${houseIdx}`}>
            {planetsInHouse.map((p, pIdx) => {
              const py = startY + pIdx * lineHeight;
              const color = PLANET_COLORS[p.abbr] || PLANET_COLORS[p.name] || '#1e293b';

              return (
                <text
                  key={pIdx}
                  x={c.cx}
                  y={py}
                  textAnchor="middle"
                  dominantBaseline="central"
                  style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
                >
                  <tspan fill={color} fontWeight="700" fontSize="15px">
                    {p.abbr || p.name}
                  </tspan>

                  {showDegrees && p.deg != null && (
                    <tspan fontSize="11px" fill="#ea580c" fontWeight="600">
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
