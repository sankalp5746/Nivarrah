'use client';
import React from 'react';

/**
 * Manglik and Kalsarpa Dosha Analysis Card
 */
export default function DoshaAnalysis({ doshas }) {
  if (!doshas) return null;
  const { manglik, kalsarpa } = doshas;

  return (
    <div className="as-dosha-grid">
      {/* Manglik Analysis */}
      {manglik && (
        <div className={`as-dosha-card ${manglik.isManglik ? 'has-dosha' : manglik.isCancelled ? 'cancelled-dosha' : 'no-dosha'}`}>
          <div className="as-card-head">
            <div className="dosha-title-wrap">
              <h5><i className="fas fa-fire"></i> Mangal / Kuja Dosha Analysis</h5>
              <span className={`status-pill ${manglik.isManglik ? 'pill-danger' : manglik.isCancelled ? 'pill-warning' : 'pill-success'}`}>
                {manglik.isManglik ? 'MANGLIK' : manglik.isCancelled ? 'CANCELLED (SHAMANA)' : 'NON-MANGLIK'}
              </span>
            </div>
          </div>

          <div className="dosha-content">
            <p className="dosha-summary">
              {manglik.isCancelled ? (
                <>
                  <strong>Dosha Cancelled:</strong> {manglik.cancellationReason}
                </>
              ) : manglik.isManglik ? (
                <>
                  Mars occupies a sensitive house from Lagna (House {manglik.houseFromLagna}), Moon (House {manglik.houseFromMoon}), or Venus (House {manglik.houseFromVenus}).
                </>
              ) : (
                <>
                  No Mangal Dosha detected. Mars is auspiciously placed outside houses 1, 2, 4, 7, 8, 12.
                </>
              )}
            </p>

            <div className="dosha-positions-row">
              <div className="d-pos-chip">
                <span>From Lagna:</span>
                <strong>House {manglik.houseFromLagna}</strong> {manglik.isFromLagna && <span className="mark-badge">Active</span>}
              </div>
              <div className="d-pos-chip">
                <span>From Moon:</span>
                <strong>House {manglik.houseFromMoon}</strong> {manglik.isFromMoon && <span className="mark-badge">Active</span>}
              </div>
              <div className="d-pos-chip">
                <span>From Venus:</span>
                <strong>House {manglik.houseFromVenus}</strong> {manglik.isFromVenus && <span className="mark-badge">Active</span>}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Kalsarpa Analysis */}
      {kalsarpa && (
        <div className={`as-dosha-card ${kalsarpa.hasKalsarpa ? 'has-dosha' : 'no-dosha'}`}>
          <div className="as-card-head">
            <div className="dosha-title-wrap">
              <h5><i className="fas fa-ring"></i> Kalsarpa Yoga Analysis</h5>
              <span className={`status-pill ${kalsarpa.hasKalsarpa ? 'pill-warning' : 'pill-success'}`}>
                {kalsarpa.hasKalsarpa ? 'PRESENT' : 'NOT PRESENT'}
              </span>
            </div>
          </div>

          <div className="dosha-content">
            <p className="dosha-summary">
              {kalsarpa.hasKalsarpa ? (
                <>
                  <strong>{kalsarpa.yogaType}:</strong> All seven classical planets are hemmed on one side of the nodal Rahu-Ketu axis.
                </>
              ) : (
                <>
                  No Kalsarpa Yoga found. Planetary positions are freely distributed on both sides of the Rahu-Ketu nodal axis.
                </>
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
