'use client';
import React, { useState, useRef, useEffect } from 'react';
import { generateKundli } from '@/lib/kundli/engine';
import { searchCities, findExactCity } from '@/lib/kundli/cities';
import { AYANAMSA_OPTIONS, CHART_STYLES } from '@/lib/kundli/constants';
import KundliReport from './KundliReport';

/**
 * Main Vedic Kundli Generator & Explorer Section
 * Replaces the toy approximation with real AstroSage-parity astronomical calculations.
 */
export default function KundliSection() {
  const [form, setForm] = useState({
    name: '',
    gender: 'Male',
    dob: '', // YYYY-MM-DD
    hrs: '',
    min: '',
    sec: '00',
    place: '',
    latitude: 28.6139,
    longitude: 77.2090,
    timezone: 5.5,
    dst: 0,
    ayanamsa: 'lahiri',
    chartStyle: 'north',
    nodeMethod: 'mean'
  });

  const [placeSearch, setPlaceSearch] = useState('');
  const [showPlaceDropdown, setShowPlaceDropdown] = useState(false);
  const [filteredCities, setFilteredCities] = useState([]);
  const [isSearchingLive, setIsSearchingLive] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const placeRef = useRef(null);
  const reportRef = useRef(null);

  // Close place dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (placeRef.current && !placeRef.current.contains(e.target)) {
        setShowPlaceDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Update place search results with instant local match and debounced live geocoding
  useEffect(() => {
    const q = placeSearch.trim();
    if (q.length < 2) {
      setFilteredCities([]);
      setIsSearchingLive(false);
      return;
    }

    // 1. Instant local results from curated Indian database (1,380+ places)
    const localResults = searchCities(q, 10);
    setFilteredCities(localResults);

    // 2. Debounced query to /api/locations (backed by live geocoding) for any village or small town
    let active = true;
    setIsSearchingLive(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/locations?q=${encodeURIComponent(q)}`);
        if (!res.ok) throw new Error('Location search failed');
        const data = await res.json();
        if (active && data.locations && data.locations.length > 0) {
          // Merge local and live results
          const seen = new Set();
          const merged = [];
          for (const item of [...data.locations, ...localResults]) {
            const norm = item.name.toLowerCase();
            if (!seen.has(norm)) {
              seen.add(norm);
              merged.push(item);
            }
          }
          setFilteredCities(merged.slice(0, 15));
        }
      } catch (err) {
        // Fallback to localResults
      } finally {
        if (active) setIsSearchingLive(false);
      }
    }, 280);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [placeSearch]);

  const update = (key, val) => {
    setForm(prev => ({ ...prev, [key]: val }));
    if (errors[key]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const handleCitySelect = (city) => {
    setForm(prev => ({
      ...prev,
      place: city.name,
      latitude: city.lat,
      longitude: city.lon,
      timezone: city.tz
    }));
    setPlaceSearch(city.name);
    setSelectedLocation(city);
    setShowPlaceDropdown(false);
  };

  const setNow = () => {
    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    update('dob', todayStr);
    update('hrs', String(now.getHours()));
    update('min', String(now.getMinutes()));
    update('sec', String(now.getSeconds()));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter name';
    if (!form.dob) {
      errs.dob = 'Please select birth date';
    } else {
      const [y, m, d] = form.dob.split('-').map(Number);
      if (!y || !m || !d || y < 1800 || y > 2100) errs.dob = 'Invalid calendar date';
    }

    if (form.hrs === '' || isNaN(Number(form.hrs)) || Number(form.hrs) < 0 || Number(form.hrs) > 23) {
      errs.hrs = 'Hour must be 0-23';
    }
    if (form.min === '' || isNaN(Number(form.min)) || Number(form.min) < 0 || Number(form.min) > 59) {
      errs.min = 'Min must be 0-59';
    }
    if (form.sec !== '' && (isNaN(Number(form.sec)) || Number(form.sec) < 0 || Number(form.sec) > 59)) {
      errs.sec = 'Sec must be 0-59';
    }

    if (!form.place.trim()) {
      errs.place = 'Please select or enter place of birth';
    } else {
      // Auto-resolve typed town if user pressed submit without clicking dropdown
      if (!selectedLocation || selectedLocation.name !== form.place.trim()) {
        const exact = findExactCity(form.place.trim());
        if (exact) {
          update('latitude', exact.lat);
          update('longitude', exact.lon);
          update('timezone', exact.tz);
          setSelectedLocation(exact);
        } else if (filteredCities.length > 0 && Math.abs(Number(form.latitude) - 28.6139) < 0.0001 && Math.abs(Number(form.longitude) - 77.2090) < 0.0001) {
          const top = filteredCities[0];
          update('latitude', top.lat);
          update('longitude', top.lon);
          update('timezone', top.tz);
          update('place', top.name);
          setPlaceSearch(top.name);
          setSelectedLocation(top);
        }
      }
    }

    if (isNaN(Number(form.latitude)) || form.latitude < -90 || form.latitude > 90) {
      errs.latitude = 'Latitude must be between -90 and +90';
    }
    if (isNaN(Number(form.longitude)) || form.longitude < -180 || form.longitude > 180) {
      errs.longitude = 'Longitude must be between -180 and +180';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleGenerate = () => {
    if (!validate()) return;

    setIsLoading(true);
    // Slight tick for visual loading feedback and smooth transition
    setTimeout(() => {
      try {
        const [y, m, d] = form.dob.split('-').map(Number);
        const calculated = generateKundli({
          name: form.name.trim(),
          gender: form.gender,
          day: d,
          month: m,
          year: y,
          hrs: parseInt(form.hrs, 10) || 0,
          min: parseInt(form.min, 10) || 0,
          sec: parseInt(form.sec, 10) || 0,
          place: form.place.trim(),
          latitude: parseFloat(form.latitude),
          longitude: parseFloat(form.longitude),
          timezone: parseFloat(form.timezone),
          dst: parseFloat(form.dst) || 0,
          ayanamsa: form.ayanamsa,
          chartStyle: form.chartStyle,
          nodeMethod: form.nodeMethod
        });

        setResult(calculated);
        setIsLoading(false);

        // Smooth scroll to report
        setTimeout(() => {
          if (reportRef.current) {
            reportRef.current.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } catch (err) {
        console.error('Calculation error:', err);
        setErrors({ general: 'Failed to compute astrological chart: ' + err.message });
        setIsLoading(false);
      }
    }, 300);
  };

  return (
    <div className="calc-card">
      <span className="calc-card-tag">Calculator 03</span>

      <div className="calc-inner">
        <div>
          <h3 className="calc-h">
            <i className="fas fa-dharmachakra"></i> Vedic Kundli &amp; Planetary System
          </h3>
          <p className="calc-sub">
            Discover your authentic Vedic Janam Kundli with verified astronomical precision. In Vedic tradition, your birth chart maps the cosmic energies, planetary periods, and karmic blueprints of your destiny.
          </p>

          {errors.general && (
            <div className="as-error-banner">
              <i className="fas fa-exclamation-triangle"></i> {errors.general}
            </div>
          )}

          {/* Form Fields matching Calculator UI */}
          <div className="field-wrap">
            <label htmlFor="as-name">Your Full Name <span className="req">*</span></label>
            <input
              type="text"
              id="as-name"
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="Enter your full name"
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && <span className="field-err">{errors.name}</span>}
          </div>

          <div className="calc-form-row-2">
            <div className="field-wrap">
              <label>Gender</label>
              <div className="as-gender-toggle">
                <button
                  type="button"
                  className={`as-gender-btn ${form.gender === 'Male' ? 'active' : ''}`}
                  onClick={() => update('gender', 'Male')}
                >
                  Male
                </button>
                <button
                  type="button"
                  className={`as-gender-btn ${form.gender === 'Female' ? 'active' : ''}`}
                  onClick={() => update('gender', 'Female')}
                >
                  Female
                </button>
              </div>
            </div>

            <div className="field-wrap">
              <label htmlFor="as-dob">Date of Birth <span className="req">*</span></label>
              <input
                type="date"
                id="as-dob"
                value={form.dob}
                onChange={(e) => update('dob', e.target.value)}
                className={errors.dob ? 'input-error' : ''}
              />
              {errors.dob && <span className="field-err">{errors.dob}</span>}
            </div>
          </div>

          <div className="field-wrap">
            <div className="time-header-wrap">
              <label htmlFor="as-hrs">Time of Birth (24-Hour) <span className="req">*</span></label>
              <button type="button" className="as-quick-now-link" onClick={setNow} title="Set current time">
                <i className="fas fa-crosshairs"></i> NOW
              </button>
            </div>
            <div className="as-time-inputs-grid">
              <div className="as-time-col">
                <input
                  type="number"
                  id="as-hrs"
                  min="0"
                  max="23"
                  value={form.hrs}
                  onChange={(e) => update('hrs', e.target.value)}
                  placeholder="HH"
                  className={errors.hrs ? 'input-error' : ''}
                />
                <span className="time-sub-tag">Hours (0-23)</span>
              </div>
              <div className="time-colon">:</div>
              <div className="as-time-col">
                <input
                  type="number"
                  id="as-min"
                  min="0"
                  max="59"
                  value={form.min}
                  onChange={(e) => update('min', e.target.value)}
                  placeholder="MM"
                  className={errors.min ? 'input-error' : ''}
                />
                <span className="time-sub-tag">Mins (0-59)</span>
              </div>
              <div className="time-colon">:</div>
              <div className="as-time-col">
                <input
                  type="number"
                  id="as-sec"
                  min="0"
                  max="59"
                  value={form.sec}
                  onChange={(e) => update('sec', e.target.value)}
                  placeholder="SS"
                />
                <span className="time-sub-tag">Secs (0-59)</span>
              </div>
            </div>
            {(errors.hrs || errors.min) && <span className="field-err">{errors.hrs || errors.min}</span>}
          </div>

          <div className="field-wrap" ref={placeRef} style={{ position: 'relative' }}>
            <label htmlFor="as-place">
              Place of Birth (City / Town / Village) <span className="req">*</span>
            </label>
            <div className="place-select-wrap">
              <div className="place-input-inner-wrap">
                <input
                  type="text"
                  id="as-place"
                  value={placeSearch}
                  onChange={(e) => {
                    setPlaceSearch(e.target.value);
                    update('place', e.target.value);
                    if (selectedLocation && selectedLocation.name !== e.target.value) {
                      setSelectedLocation(null);
                    }
                    setShowPlaceDropdown(true);
                  }}
                  onFocus={() => setShowPlaceDropdown(true)}
                  placeholder="Type city, town, taluka or village (e.g. Amalner, Kalyan, Sivakasi, Baramati)"
                  autoComplete="off"
                  className={errors.place ? 'input-error' : ''}
                />
                {isSearchingLive && (
                  <span className="place-input-spinner" title="Searching all Indian locations...">
                    <i className="fas fa-spinner fa-spin"></i>
                  </span>
                )}
              </div>

              {showPlaceDropdown && placeSearch.trim().length >= 2 && (
                <ul className="place-dropdown">
                  {filteredCities.map((city, idx) => (
                    <li
                      key={idx}
                      className={`place-option ${form.place === city.name ? 'selected' : ''}`}
                      onClick={() => handleCitySelect(city)}
                    >
                      <i className="fas fa-map-marker-alt place-marker-icon"></i>
                      <div className="place-option-info">
                        <strong className="place-option-title">{city.name}</strong>
                        <span className="city-coords">
                          {city.lat.toFixed(2)}°N, {city.lon.toFixed(2)}°E &bull; TZ: +{city.tz}
                          {city.source === 'live' ? ' &bull; Live Geocoded' : ''}
                        </span>
                      </div>
                    </li>
                  ))}
                  {isSearchingLive && (
                    <li className="place-dropdown-status">
                      <i className="fas fa-search fa-spin"></i> Searching across all Indian districts, towns & villages...
                    </li>
                  )}
                  {!isSearchingLive && filteredCities.length === 0 && (
                    <li className="place-dropdown-empty">
                      <i className="fas fa-info-circle"></i> No exact location found. Try typing your district name, or enter coordinates in Advanced Settings below.
                    </li>
                  )}
                </ul>
              )}
            </div>
            {selectedLocation && (
              <div className="place-confirmed-pill">
                <i className="fas fa-check-circle"></i>
                <span>
                  <strong>Selected:</strong> {selectedLocation.name} &bull; Coordinates: {selectedLocation.lat}&deg;N, {selectedLocation.lon}&deg;E &bull; Timezone: IST +{selectedLocation.tz}
                </span>
              </div>
            )}
            {errors.place && <span className="field-err">{errors.place}</span>}
          </div>

          <div className="as-advanced-toggle-wrap">
            <button
              type="button"
              className="as-advanced-link-btn"
              onClick={() => setShowAdvanced(!showAdvanced)}
            >
              <i className={`fas fa-chevron-${showAdvanced ? 'up' : 'down'}`}></i>{' '}
              {showAdvanced ? 'Hide Advanced Settings' : 'Advanced Astronomical Settings (Ayanamsa, Coordinates, Chart Style)'}
            </button>
          </div>

          {showAdvanced && (
            <div className="as-advanced-panel">
              <div className="calc-form-row-2">
                <div className="field-wrap">
                  <label htmlFor="as-lat">Latitude (° N/S)</label>
                  <input
                    type="number"
                    id="as-lat"
                    step="0.0001"
                    value={form.latitude}
                    onChange={(e) => update('latitude', e.target.value)}
                  />
                </div>
                <div className="field-wrap">
                  <label htmlFor="as-lon">Longitude (° E/W)</label>
                  <input
                    type="number"
                    id="as-lon"
                    step="0.0001"
                    value={form.longitude}
                    onChange={(e) => update('longitude', e.target.value)}
                  />
                </div>
              </div>

              <div className="calc-form-row-2">
                <div className="field-wrap">
                  <label htmlFor="as-tz">Time Zone (UTC Offset)</label>
                  <input
                    type="number"
                    id="as-tz"
                    step="0.25"
                    value={form.timezone}
                    onChange={(e) => update('timezone', e.target.value)}
                  />
                </div>
                <div className="field-wrap">
                  <label htmlFor="as-dst">DST Correction</label>
                  <select
                    id="as-dst"
                    value={form.dst}
                    onChange={(e) => update('dst', e.target.value)}
                  >
                    <option value="0">0 Hours</option>
                    <option value="1">+1 Hour</option>
                    <option value="2">+2 Hours</option>
                  </select>
                </div>
              </div>

              <div className="calc-form-row-2">
                <div className="field-wrap">
                  <label htmlFor="as-ayanamsa">Ayanamsa System</label>
                  <select
                    id="as-ayanamsa"
                    value={form.ayanamsa}
                    onChange={(e) => update('ayanamsa', e.target.value)}
                  >
                    {AYANAMSA_OPTIONS.map(opt => (
                      <option key={opt.code} value={opt.code}>{opt.name}</option>
                    ))}
                  </select>
                </div>
                <div className="field-wrap">
                  <label htmlFor="as-chartstyle">Default Chart Style</label>
                  <select
                    id="as-chartstyle"
                    value={form.chartStyle}
                    onChange={(e) => update('chartStyle', e.target.value)}
                  >
                    {CHART_STYLES.map(s => (
                      <option key={s.code} value={s.code}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field-wrap" style={{ marginBottom: 0 }}>
                <label htmlFor="as-nodemethod">Rahu / Ketu Node Mode</label>
                <select
                  id="as-nodemethod"
                  value={form.nodeMethod}
                  onChange={(e) => update('nodeMethod', e.target.value)}
                >
                  <option value="mean">Mean Node (AstroSage Vedic Default)</option>
                  <option value="true">True Node (Oscillating)</option>
                </select>
              </div>
            </div>
          )}

          <button
            type="button"
            className="btn-primary btn-full"
            onClick={handleGenerate}
            disabled={isLoading}
            style={{ marginTop: '16px' }}
          >
            {isLoading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i> CALCULATING ASTRONOMICAL POSITIONS...
              </>
            ) : (
              <>
                CALCULATE VEDIC KUNDLI <i className="fas fa-arrow-right"></i>
              </>
            )}
          </button>

          {/* Chaldean/Vedic Reference Table matching image */}
          <div className="chaldean-table">
            <div className="ch-header">Vedic Navagraha &amp; Planetary Rulership Chart</div>
            <div className="ch-body">
              <div className="ch-row">
                <span>1 • SUN</span>
                <span>2 • MOON</span>
                <span>3 • JUP</span>
                <span>4 • RAHU</span>
                <span>5 • MERC</span>
                <span>6 • VEN</span>
                <span>7 • KETU</span>
                <span>8 • SAT</span>
              </div>
              <div className="ch-row ch-letters">
                <span>सूर्य • LEO</span>
                <span>चन्द्र • CAN</span>
                <span>गुरु • SAG</span>
                <span>राहु • SWAK</span>
                <span>बुध • GEM</span>
                <span>शुक्र • TAU</span>
                <span>केतु • MOK</span>
                <span>शनि • CAP</span>
              </div>
            </div>
          </div>

          <div className="calc-sloka" style={{ marginTop: '18px' }}>
            <p>नाम्नि रूपं प्रतिष्ठितम् &bull; यत्पिण्डे तद्ब्रह्माण्डे</p>
            <cite>In the name rests the form &bull; As in the microcosm, so in the macrocosm</cite>
          </div>
        </div>

        {/* Right Column: Result / Preview */}
        <div>
          <div className="calc-result show">
            {!result ? (
              <div>
                <span className="res-label">AstroSage Parity Engine</span>
                <div className="res-num" style={{ fontSize: '1.75rem', color: 'var(--olive)', marginBottom: '8px', lineHeight: 1.2 }}>
                  Janam Kundli Blueprint
                </div>
                <p className="res-body" style={{ fontStyle: 'normal', marginBottom: '14px' }}>
                  Generate your authentic Vedic birth chart calculated with verified astronomical precision and ancient Vedic principles:
                </p>
                <div className="kundli-feature-tags">
                  <span className="planet-chip">✦ Lagna &amp; Rashi Charts</span>
                  <span className="planet-chip">✦ 16 Shodashvargas</span>
                  <span className="planet-chip">✦ Vimshottari Dasha</span>
                  <span className="planet-chip">✦ Planetary Dignities</span>
                  <span className="planet-chip">✦ Vedic Panchang</span>
                  <span className="planet-chip">✦ Manglik Dosha Analysis</span>
                  <span className="planet-chip">✦ North, South &amp; East Indian</span>
                </div>
                <p className="calc-note" style={{ marginTop: '18px' }}>
                  Fill in your birth details and click <strong>Calculate Vedic Kundli</strong> to unveil your astrological map.
                </p>
              </div>
            ) : (
              <div>
                <span className="res-label">Calculated Janam Kundli</span>
                <div className="res-num" style={{ fontSize: '1.9rem', color: 'var(--gold)', marginBottom: '4px' }}>
                  {result.summary?.lagna} Ascendant
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-soft)', marginBottom: '8px' }}>
                  {result.birthDetails?.name} &bull; {result.birthDetails?.place}
                </p>
                <span className="planet-chip">Moon in {result.summary?.moonSign} &bull; {result.summary?.moonNakshatra}</span>
                <p className="res-vedic" style={{ marginTop: '6px' }}>
                  लग्न: {result.summary?.lagnaHindi} &bull; राशि: {result.summary?.moonSignHindi}
                </p>

                <div className="dual-result" style={{ marginTop: '14px', marginBottom: '14px' }}>
                  <div>
                    <span className="res-label">Current Dasha</span>
                    <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--olive)' }}>
                      {result.summary?.dashaBalance?.split(' ')[0] || 'Dasha'}
                    </div>
                    <span style={{ fontSize: '0.74rem', color: 'var(--ink-soft)' }}>
                      {result.summary?.dashaBalance}
                    </span>
                  </div>
                  <div className="result-divider"></div>
                  <div>
                    <span className="res-label">Manglik Status</span>
                    <div style={{ fontSize: '1.05rem', fontWeight: 600, color: result.doshas?.manglik?.isManglik ? '#b91c1c' : '#15803d' }}>
                      {result.doshas?.manglik?.isManglik ? 'Manglik' : 'Non-Manglik'}
                    </div>
                    <span style={{ fontSize: '0.74rem', color: 'var(--ink-soft)' }}>
                      {result.doshas?.manglik?.isManglik ? 'Remedies advised' : 'Dosha free'}
                    </span>
                  </div>
                </div>

                <p className="res-body" style={{ fontStyle: 'normal', fontSize: '0.82rem' }}>
                  Sun Sign: <strong>{result.summary?.sunSign}</strong> ({result.summary?.sunSignHindi})<br />
                  Ayanamsa: <strong>{result.meta?.ayanamsaSelected}</strong> ({result.meta?.ayanamsaDms})
                </p>

                <button
                  type="button"
                  className="btn-primary btn-full"
                  style={{ marginTop: '16px', padding: '11px 18px', fontSize: '0.82rem' }}
                  onClick={() => {
                    reportRef.current?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Explore Full Report &amp; Charts <i className="fas fa-arrow-down"></i>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Generated Kundli Report Area ── */}
      {result && (
        <div ref={reportRef} className="as-report-full-wrap" style={{ marginTop: '36px', paddingTop: '28px', borderTop: '1px solid var(--border)' }}>
          <KundliReport
            result={result}
            onEditDetails={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </div>
      )}
    </div>
  );
}
