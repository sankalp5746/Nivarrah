'use client';
import React, { useState } from 'react';

/**
 * Interactive Planetary Positions Table (Graha Spashta)
 * Matches AstroSage planetary table fields with sortable columns and dignity badges.
 */
export default function PlanetaryTable({ planets = [], ascendant = null }) {
  const [sortField, setSortField] = useState('house');
  const [sortAsc, setSortAsc] = useState(true);

  const allItems = [];
  if (ascendant) {
    allItems.push({
      key: 'Asc',
      name: 'Ascendant (Lagna)',
      abbr: 'Asc',
      vedic: 'लग्न',
      color: '#0f172a',
      signNumber: ascendant.signNumber,
      signName: ascendant.signName,
      signHindi: ascendant.signHindi,
      signLord: ascendant.signLord,
      house: 1,
      dmsString: ascendant.dmsString,
      nakshatraName: ascendant.nakshatraName,
      pada: ascendant.pada,
      nakshatraLord: ascendant.nakshatraLord,
      isRetro: false,
      isCombust: false,
      dignity: 'Lagna',
      siderealLongitude: ascendant.siderealLongitude
    });
  }

  planets.forEach(p => allItems.push(p));

  const sortedItems = [...allItems].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];

    if (sortField === 'house') {
      valA = a.house || 0;
      valB = b.house || 0;
    } else if (sortField === 'degree') {
      valA = a.siderealLongitude || 0;
      valB = b.siderealLongitude || 0;
    } else if (sortField === 'name') {
      valA = a.name;
      valB = b.name;
    } else if (sortField === 'sign') {
      valA = a.signNumber || 0;
      valB = b.signNumber || 0;
    }

    if (valA < valB) return sortAsc ? -1 : 1;
    if (valA > valB) return sortAsc ? 1 : -1;
    return 0;
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const getDignityBadgeClass = (dignity) => {
    switch (dignity) {
      case 'Exalted': return 'dignity-exalted';
      case 'Own Sign': return 'dignity-own';
      case 'Friendly': return 'dignity-friendly';
      case 'Debilitated': return 'dignity-debilitated';
      case 'Enemy': return 'dignity-enemy';
      case 'Lagna': return 'dignity-lagna';
      default: return 'dignity-neutral';
    }
  };

  return (
    <div className="as-planetary-table-card">
      <div className="as-table-header">
        <h4><i className="fas fa-table"></i> Planetary Positions &amp; Status (Graha Spashta)</h4>
        <span className="as-table-subtitle">All positions computed with true Lahiri Chitrapaksha Ayanamsa</span>
      </div>

      <div className="table-responsive">
        <table className="as-graha-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('name')} className="sortable-th">
                Planet {sortField === 'name' && (sortAsc ? '▲' : '▼')}
              </th>
              <th>Status</th>
              <th onClick={() => handleSort('sign')} className="sortable-th">
                Sign / Rashi {sortField === 'sign' && (sortAsc ? '▲' : '▼')}
              </th>
              <th onClick={() => handleSort('degree')} className="sortable-th">
                Sign Degree {sortField === 'degree' && (sortAsc ? '▲' : '▼')}
              </th>
              <th onClick={() => handleSort('house')} className="sortable-th">
                House {sortField === 'house' && (sortAsc ? '▲' : '▼')}
              </th>
              <th>Nakshatra</th>
              <th>Pada</th>
              <th>Nak Lord</th>
              <th>Sign Lord</th>
              <th>Dignity</th>
            </tr>
          </thead>
          <tbody>
            {sortedItems.map((p) => (
              <tr key={p.key} className={p.key === 'Asc' ? 'row-lagna' : ''}>
                <td className="planet-name-cell">
                  <span className="planet-dot" style={{ backgroundColor: p.color }}></span>
                  <strong>{p.name}</strong> <span className="vedic-label">({p.vedic})</span>
                </td>
                <td>
                  {p.key === 'Asc' ? (
                    <span className="motion-badge motion-direct">L</span>
                  ) : p.isRetro ? (
                    <span className="motion-badge motion-retro" title="Retrograde (Vakri)">R</span>
                  ) : (
                    <span className="motion-badge motion-direct" title="Direct (Margi)">D</span>
                  )}
                  {p.isCombust && <span className="combust-badge" title="Combust (Asta)">Asta</span>}
                </td>
                <td>
                  <strong>{p.signName}</strong> <span className="text-muted">({p.signHindi})</span>
                </td>
                <td className="dms-cell">
                  <code>{p.dmsString}</code>
                </td>
                <td className="house-cell">
                  <span className="house-chip">H{p.house}</span>
                </td>
                <td>{p.nakshatraName}</td>
                <td className="pada-cell">{p.pada}</td>
                <td>{p.nakshatraLord}</td>
                <td>{p.signLord}</td>
                <td>
                  <span className={`dignity-badge ${getDignityBadgeClass(p.dignity)}`}>
                    {p.dignity}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
