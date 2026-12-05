'use client';
import React, { useState } from 'react';

/**
 * Vimshottari Dasha Multi-Level Explorer
 * Allows expanding Mahadasha -> Antardasha -> Pratyantardasha
 */
export default function DashaTimeline({ dashaData }) {
  const [expandedMaha, setExpandedMaha] = useState(null);
  const [expandedAntar, setExpandedAntar] = useState(null);

  if (!dashaData || !dashaData.mahadashas) return null;

  const { balanceText, mahadashas, currentActive } = dashaData;

  const toggleMaha = (lord) => {
    if (expandedMaha === lord) {
      setExpandedMaha(null);
      setExpandedAntar(null);
    } else {
      setExpandedMaha(lord);
      setExpandedAntar(null);
    }
  };

  const toggleAntar = (lord, e) => {
    e.stopPropagation();
    if (expandedAntar === lord) {
      setExpandedAntar(null);
    } else {
      setExpandedAntar(lord);
    }
  };

  return (
    <div className="as-dasha-card">
      <div className="as-dasha-header">
        <div>
          <h4><i className="fas fa-hourglass-half"></i> Vimshottari Dasha Timeline (120 Years)</h4>
          <p className="as-dasha-balance">
            <strong>Dasha Balance at Birth:</strong> <span className="highlight-tag">{balanceText}</span>
          </p>
        </div>

        {currentActive && (
          <div className="as-active-dasha-badge">
            <span className="live-dot"></span>
            <div>
              <span className="live-label">Currently Running:</span>
              <p className="live-period">
                {currentActive.mahadasha} &gt; {currentActive.antardasha} {currentActive.pratyantardasha ? `> ${currentActive.pratyantardasha}` : ''}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="as-dasha-list">
        {mahadashas.map((m) => {
          const isCurrentMaha = currentActive && currentActive.mahadasha === m.lord;
          const isExpanded = expandedMaha === m.lord;

          return (
            <div
              key={m.lord}
              className={`as-maha-item ${isCurrentMaha ? 'active-maha' : ''} ${isExpanded ? 'expanded' : ''}`}
            >
              <div className="as-maha-header" onClick={() => toggleMaha(m.lord)}>
                <div className="as-maha-title">
                  <span className="dasha-lord-icon">{m.lord.substring(0, 2)}</span>
                  <div>
                    <h5 className="dasha-lord-name">
                      {m.lord} Mahadasha
                      {isCurrentMaha && <span className="current-badge">CURRENT</span>}
                    </h5>
                    <span className="dasha-duration">Duration: {m.years} Years</span>
                  </div>
                </div>

                <div className="as-maha-dates">
                  <span className="date-range">{m.startDate} — {m.endDate}</span>
                  <i className={`fas fa-chevron-${isExpanded ? 'up' : 'down'} expand-icon`}></i>
                </div>
              </div>

              {/* Expanded Antardashas */}
              {isExpanded && (
                <div className="as-antar-container">
                  <h6 className="as-antar-header-title">Antardashas (Sub-periods) for {m.lord}:</h6>
                  <div className="as-antar-grid">
                    {m.antardashas.map((a) => {
                      const isCurrentAntar = isCurrentMaha && currentActive.antardasha === a.lord;
                      const isAntarExpanded = expandedAntar === a.lord;

                      return (
                        <div
                          key={a.lord}
                          className={`as-antar-card ${isCurrentAntar ? 'active-antar' : ''} ${isAntarExpanded ? 'antar-expanded' : ''}`}
                          onClick={(e) => toggleAntar(a.lord, e)}
                        >
                          <div className="as-antar-info">
                            <div className="as-antar-name">
                              <strong>{m.lord} — {a.lord}</strong>
                              {isCurrentAntar && <span className="mini-current-tag">ACTIVE</span>}
                            </div>
                            <span className="as-antar-dates">{a.startDate} to {a.endDate}</span>
                          </div>

                          <div className="as-antar-action">
                            <span className="praty-hint">
                              {isAntarExpanded ? 'Hide' : 'Pratyantar'} <i className={`fas fa-caret-${isAntarExpanded ? 'up' : 'down'}`}></i>
                            </span>
                          </div>

                          {/* Expanded Pratyantardashas */}
                          {isAntarExpanded && a.pratyantardashas && (
                            <div className="as-praty-dropdown" onClick={(e) => e.stopPropagation()}>
                              <table className="as-praty-table">
                                <thead>
                                  <tr>
                                    <th>Pratyantar</th>
                                    <th>Start Date</th>
                                    <th>End Date</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {a.pratyantardashas.map((p, idx) => (
                                    <tr key={idx} className={isCurrentAntar && currentActive.pratyantardasha === p.lord ? 'active-praty-row' : ''}>
                                      <td>
                                        <strong>{p.lord}</strong>
                                        {isCurrentAntar && currentActive.pratyantardasha === p.lord && (
                                          <span className="micro-current-dot">●</span>
                                        )}
                                      </td>
                                      <td>{p.startDate}</td>
                                      <td>{p.endDate}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
