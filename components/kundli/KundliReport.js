'use client';
import React, { useState } from 'react';
import KundliChart from './KundliChart';
import PlanetaryTable from './PlanetaryTable';
import DashaTimeline from './DashaTimeline';
import DivisionalChartsView from './DivisionalChartsView';
import PanchangCard from './PanchangCard';
import DoshaAnalysis from './DoshaAnalysis';
import NorthIndianChart from './NorthIndianChart';
import SouthIndianChart from './SouthIndianChart';
import EastIndianChart from './EastIndianChart';

/**
 * Complete Data-Driven Kundli Report Component
 * Matches AstroSage report sections with Nivarrah's sacred aesthetic.
 */
export default function KundliReport({
  result,
  onEditDetails = null
}) {
  const [activeTab, setActiveTab] = useState('charts');
  const [modalChart, setModalChart] = useState(null);

  if (!result) return null;

  const { birthDetails, summary, planets, ascendant, d1Houses, divisionalCharts, dasha, panchang, doshas, meta } = result;

  const d1Chart = divisionalCharts?.D1 || { houses: d1Houses, planets, lagnaSignNumber: ascendant.signNumber };
  const d9Chart = divisionalCharts?.D9 || { houses: [], planets: [], lagnaSignNumber: 1 };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="as-kundli-report-wrapper" id="kundli-report-section">
      {/* ── Report Header & Summary ── */}
      <div className="as-report-header-card">
        <div className="as-header-top-row">
          <div>
            <span className="eyebrow-tag"><i className="fas fa-om"></i> Vedic Horoscope Report</span>
            <h3 className="as-report-native-name">{birthDetails.name || 'Janam Kundli'}</h3>
            <p className="as-report-coords">
              <i className="fas fa-map-marker-alt"></i> {birthDetails.place} &bull; Lat: {birthDetails.latitude}° N, Lon: {birthDetails.longitude}° E &bull; TZ: +{birthDetails.timezone}
            </p>
          </div>

          <div className="as-report-header-actions">
            {onEditDetails && (
              <button type="button" className="as-outline-btn" onClick={onEditDetails}>
                <i className="fas fa-edit"></i> Edit Details
              </button>
            )}
            <button type="button" className="as-outline-btn" onClick={handlePrint}>
              <i className="fas fa-print"></i> Print Report
            </button>
          </div>
        </div>

        {/* ── Sacred Summary Cards Grid ── */}
        <div className="as-summary-cards-grid">
          <div className="as-sum-card">
            <span className="as-sum-label">Ascendant (Lagna)</span>
            <h4 className="as-sum-val">{summary.lagna} <span className="hindi-txt">({summary.lagnaHindi})</span></h4>
            <span className="as-sum-sub">{summary.lagnaDegreeDms} &bull; {summary.lagnaNakshatra}</span>
            <span className="as-sum-extra">Lord: <strong>{summary.lagnaLord}</strong></span>
          </div>

          <div className="as-sum-card">
            <span className="as-sum-label">Moon Sign (Rashi)</span>
            <h4 className="as-sum-val">{summary.moonSign} <span className="hindi-txt">({summary.moonSignHindi})</span></h4>
            <span className="as-sum-sub">{summary.moonNakshatra}</span>
            <span className="as-sum-extra">Lord: <strong>{summary.moonSignLord}</strong> &bull; Nak Lord: <strong>{summary.moonNakshatraLord}</strong></span>
          </div>

          <div className="as-sum-card">
            <span className="as-sum-label">Sun Sign (Surya Rashi)</span>
            <h4 className="as-sum-val">{summary.sunSign} <span className="hindi-txt">({summary.sunSignHindi})</span></h4>
            <span className="as-sum-sub">Vedic Sidereal Sign</span>
            <span className="as-sum-extra">Ayanamsa: <strong>{meta.ayanamsaDms} ({meta.ayanamsaSelected})</strong></span>
          </div>

          <div className="as-sum-card">
            <span className="as-sum-label">Birth Dasha Balance</span>
            <h4 className="as-sum-val dasha-bal-val">{summary.dashaBalance}</h4>
            <span className="as-sum-sub">Vimshottari 120-Year Cycle</span>
            <span className="as-sum-extra">LMT: <strong>{birthDetails.lmt}</strong> &bull; ST: <strong>{birthDetails.siderealTime}</strong></span>
          </div>
        </div>
      </div>

      {/* ── Report Tabbed Navigation ── */}
      <div className="as-report-nav-tabs" role="tablist">
        <button
          type="button"
          className={`as-tab-btn ${activeTab === 'charts' ? 'active' : ''}`}
          onClick={() => setActiveTab('charts')}
          role="tab"
          aria-selected={activeTab === 'charts'}
        >
          <i className="fas fa-dharmachakra"></i> Primary Charts (D1 &amp; D9)
        </button>

        <button
          type="button"
          className={`as-tab-btn ${activeTab === 'planets' ? 'active' : ''}`}
          onClick={() => setActiveTab('planets')}
          role="tab"
          aria-selected={activeTab === 'planets'}
        >
          <i className="fas fa-list-ul"></i> Planetary Positions
        </button>

        <button
          type="button"
          className={`as-tab-btn ${activeTab === 'dasha' ? 'active' : ''}`}
          onClick={() => setActiveTab('dasha')}
          role="tab"
          aria-selected={activeTab === 'dasha'}
        >
          <i className="fas fa-hourglass-half"></i> Vimshottari Dasha
        </button>

        <button
          type="button"
          className={`as-tab-btn ${activeTab === 'vargas' ? 'active' : ''}`}
          onClick={() => setActiveTab('vargas')}
          role="tab"
          aria-selected={activeTab === 'vargas'}
        >
          <i className="fas fa-th"></i> Divisional Charts (वर्ग)
        </button>

        <button
          type="button"
          className={`as-tab-btn ${activeTab === 'panchang' ? 'active' : ''}`}
          onClick={() => setActiveTab('panchang')}
          role="tab"
          aria-selected={activeTab === 'panchang'}
        >
          <i className="fas fa-calendar-alt"></i> Panchang &amp; Avakhada
        </button>

        <button
          type="button"
          className={`as-tab-btn ${activeTab === 'doshas' ? 'active' : ''}`}
          onClick={() => setActiveTab('doshas')}
          role="tab"
          aria-selected={activeTab === 'doshas'}
        >
          <i className="fas fa-shield-alt"></i> Doshas &amp; Yogas
        </button>
      </div>

      {/* ── Active Tab Content ── */}
      <div className="as-tab-content-area">
        {/* Tab 1: Charts (D1 & D9) */}
        {activeTab === 'charts' && (
          <div className="as-charts-side-by-side">
            <KundliChart
              title="Lagna Chart (D1 — Rashi)"
              subtitle="Physical Self, Health, Core Tendencies & Life Path"
              houses={d1Chart.houses}
              planets={d1Chart.planets}
              lagnaSignNumber={d1Chart.lagnaSignNumber}
              defaultStyle={meta.chartStyleSelected || 'north'}
              allowStyleSwitch={true}
              onOpenModal={setModalChart}
            />

            <KundliChart
              title="Navamsa Chart (D9 — नवांश)"
              subtitle="Dharma, Inner Strength, Marriage & Second Half of Life"
              houses={d9Chart.houses}
              planets={d9Chart.planets}
              lagnaSignNumber={d9Chart.lagnaSignNumber}
              defaultStyle={meta.chartStyleSelected || 'north'}
              allowStyleSwitch={true}
              onOpenModal={setModalChart}
            />
          </div>
        )}

        {/* Tab 2: Planetary Table */}
        {activeTab === 'planets' && (
          <PlanetaryTable planets={planets} ascendant={ascendant} />
        )}

        {/* Tab 3: Vimshottari Dasha */}
        {activeTab === 'dasha' && (
          <DashaTimeline dashaData={dasha} />
        )}

        {/* Tab 4: Divisional Charts */}
        {activeTab === 'vargas' && (
          <DivisionalChartsView
            divisionalCharts={divisionalCharts}
            defaultStyle={meta.chartStyleSelected || 'north'}
            onOpenModal={setModalChart}
          />
        )}

        {/* Tab 5: Panchang & Avakhada */}
        {activeTab === 'panchang' && (
          <PanchangCard panchang={panchang} birthDetails={birthDetails} />
        )}

        {/* Tab 6: Doshas & Yogas */}
        {activeTab === 'doshas' && (
          <DoshaAnalysis doshas={doshas} />
        )}
      </div>

      {/* ── Full Screen Chart Modal ── */}
      {modalChart && (
        <div className="as-modal-backdrop" onClick={() => setModalChart(null)}>
          <div className="as-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="as-modal-header">
              <div className="as-modal-header-text">
                <span className="as-modal-badge">Vedic Astrology Full Screen Visualiser</span>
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
              {modalChart.style === 'south' ? (
                <SouthIndianChart
                  planets={modalChart.planets}
                  lagnaSignNumber={modalChart.lagnaSignNumber}
                  showDegrees={modalChart.showDegrees}
                  isModalView={true}
                  title={modalChart.title}
                />
              ) : modalChart.style === 'east' ? (
                <EastIndianChart
                  planets={modalChart.planets}
                  lagnaSignNumber={modalChart.lagnaSignNumber}
                  showDegrees={modalChart.showDegrees}
                  isModalView={true}
                  title={modalChart.title}
                />
              ) : (
                <NorthIndianChart
                  houses={modalChart.houses}
                  lagnaSignNumber={modalChart.lagnaSignNumber}
                  showDegrees={modalChart.showDegrees}
                  isModalView={true}
                  title={modalChart.title}
                />
              )}
            </div>
            <div className="as-modal-footer">
              <span><i className="fas fa-info-circle"></i> Press ESC or click outside to close full screen view</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
