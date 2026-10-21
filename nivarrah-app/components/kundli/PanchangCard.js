'use client';
import React from 'react';

/**
 * Panchang and Avakhada Chakra Card
 */
export default function PanchangCard({ panchang, birthDetails }) {
  if (!panchang) return null;
  const { tithi, paksha, yoga, karana, sunrise, sunset, dayDuration, avakhada } = panchang;

  return (
    <div className="as-panchang-grid">
      {/* 1. Sacred Birth Calendar (Panchang) */}
      <div className="as-panchang-card">
        <div className="as-card-head">
          <h5><i className="fas fa-sun"></i> Birth Panchang (पञ्चाङ्ग)</h5>
          <span className="card-sub-tag">Traditional 5-Limbed Calendar</span>
        </div>

        <div className="panchang-items-grid">
          <div className="p-item">
            <span className="p-label">Tithi</span>
            <p className="p-val">{tithi} ({paksha})</p>
          </div>
          <div className="p-item">
            <span className="p-label">Paksha</span>
            <p className="p-val">{paksha}</p>
          </div>
          <div className="p-item">
            <span className="p-label">Yoga</span>
            <p className="p-val">{yoga}</p>
          </div>
          <div className="p-item">
            <span className="p-label">Karana</span>
            <p className="p-val">{karana}</p>
          </div>
          <div className="p-item">
            <span className="p-label">Sunrise</span>
            <p className="p-val">{sunrise}</p>
          </div>
          <div className="p-item">
            <span className="p-label">Sunset</span>
            <p className="p-val">{sunset}</p>
          </div>
          <div className="p-item">
            <span className="p-label">Day Duration</span>
            <p className="p-val">{dayDuration}</p>
          </div>
          <div className="p-item">
            <span className="p-label">Sidereal Time</span>
            <p className="p-val">{birthDetails?.siderealTime || '—'}</p>
          </div>
        </div>
      </div>

      {/* 2. Avakhada Chakra */}
      {avakhada && (
        <div className="as-panchang-card">
          <div className="as-card-head">
            <h5><i className="fas fa-dharmachakra"></i> Avakhada Chakra (अवकहड़ा चक्र)</h5>
            <span className="card-sub-tag">Karmic &amp; Compatibility Attributes</span>
          </div>

          <div className="panchang-items-grid">
            <div className="p-item">
              <span className="p-label">Varna</span>
              <p className="p-val">{avakhada.varna}</p>
            </div>
            <div className="p-item">
              <span className="p-label">Vashya</span>
              <p className="p-val">{avakhada.vashya}</p>
            </div>
            <div className="p-item">
              <span className="p-label">Yoni (Animal)</span>
              <p className="p-val">{avakhada.yoni}</p>
            </div>
            <div className="p-item">
              <span className="p-label">Gana</span>
              <p className="p-val">{avakhada.gana}</p>
            </div>
            <div className="p-item">
              <span className="p-label">Nadi</span>
              <p className="p-val">{avakhada.nadi}</p>
            </div>
            <div className="p-item">
              <span className="p-label">Paya (Nakshatra)</span>
              <p className="p-val">{avakhada.paya}</p>
            </div>
            <div className="p-item">
              <span className="p-label">Moon in House</span>
              <p className="p-val">House {avakhada.moonHouse}</p>
            </div>
            <div className="p-item">
              <span className="p-label">LMT at Birth</span>
              <p className="p-val">{birthDetails?.lmt || '—'}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
