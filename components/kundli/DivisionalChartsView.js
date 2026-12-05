'use client';
import React, { useState } from 'react';
import KundliChart from './KundliChart';
import { DIVISIONAL_CHARTS } from '@/lib/kundli/constants';

/**
 * Interactive Divisional Charts Explorer (Varga Charts)
 */
export default function DivisionalChartsView({
  divisionalCharts = {},
  defaultStyle = 'north',
  onOpenModal = null
}) {
  const [selectedVarga, setSelectedVarga] = useState('D9');

  const chartModel = divisionalCharts[selectedVarga] || divisionalCharts['D9'] || divisionalCharts['D1'];
  if (!chartModel) return null;

  return (
    <div className="as-divisional-view-card">
      <div className="as-varga-selector-bar">
        <div className="varga-select-label">
          <strong>Select Divisional Chart (वर्ग चक्र):</strong>
        </div>
        <div className="varga-pills-scroll">
          {DIVISIONAL_CHARTS.map((v) => {
            const isSelected = selectedVarga === v.id;
            return (
              <button
                key={v.id}
                type="button"
                className={`varga-pill-btn ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedVarga(v.id)}
              >
                <strong>{v.id}</strong> {v.name.split('—')[1]?.trim() || ''}
              </button>
            );
          })}
        </div>
      </div>

      <div className="as-varga-chart-container">
        <KundliChart
          title={chartModel.name}
          subtitle={chartModel.title}
          houses={chartModel.houses}
          planets={chartModel.planets}
          lagnaSignNumber={chartModel.lagnaSignNumber}
          defaultStyle={defaultStyle}
          allowStyleSwitch={true}
          onOpenModal={onOpenModal}
        />
      </div>
    </div>
  );
}
