'use client';
import React, { useState, useRef } from 'react';
import NorthIndianChart from './NorthIndianChart';
import SouthIndianChart from './SouthIndianChart';
import EastIndianChart from './EastIndianChart';

/**
 * Universal Kundli Chart Component
 * Supports style switching (North, South, East Indian), degree toggling,
 * full-screen modal expansion, and high-resolution PNG / SVG download.
 */
export default function KundliChart({
  title = 'Birth Chart',
  subtitle = '',
  houses = [],
  planets = [],
  lagnaSignNumber = 1,
  defaultStyle = 'north',
  allowStyleSwitch = true,
  onOpenModal = null
}) {
  const [style, setStyle] = useState(defaultStyle);
  const [showDegrees, setShowDegrees] = useState(true);
  const chartRef = useRef(null);

  // Download chart as PNG
  const downloadPNG = () => {
    if (!chartRef.current) return;
    const svgElement = chartRef.current.querySelector('svg');
    if (!svgElement) return;

    const svgString = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const URL = window.URL || window.webkitURL || window;
    const blobURL = URL.createObjectURL(svgBlob);

    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1200; // High-resolution export
      canvas.height = 1200;
      const context = canvas.getContext('2d');
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      const pngURL = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngURL;
      const safeTitle = (title || 'kundli-chart').toLowerCase().replace(/\s+/g, '-');
      downloadLink.download = `${safeTitle}-${style}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(blobURL);
    };
    image.src = blobURL;
  };

  // Download chart as SVG
  const downloadSVG = () => {
    if (!chartRef.current) return;
    const svgElement = chartRef.current.querySelector('svg');
    if (!svgElement) return;

    const svgString = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const URL = window.URL || window.webkitURL || window;
    const blobURL = URL.createObjectURL(svgBlob);

    const downloadLink = document.createElement('a');
    downloadLink.href = blobURL;
    const safeTitle = (title || 'kundli-chart').toLowerCase().replace(/\s+/g, '-');
    downloadLink.download = `${safeTitle}-${style}.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(blobURL);
  };

  return (
    <div className="as-chart-box">
      <div className="as-chart-box-header">
        <div>
          <h5 className="as-chart-box-title">{title}</h5>
          {subtitle && <p className="as-chart-box-sub">{subtitle}</p>}
        </div>

        <div className="as-chart-controls">
          {allowStyleSwitch && (
            <div className="as-style-toggle-group" role="group" aria-label="Chart Style">
              <button
                type="button"
                className={`as-style-pill ${style === 'north' ? 'active' : ''}`}
                onClick={() => setStyle('north')}
                title="North Indian Style"
              >
                North
              </button>
              <button
                type="button"
                className={`as-style-pill ${style === 'south' ? 'active' : ''}`}
                onClick={() => setStyle('south')}
                title="South Indian Style"
              >
                South
              </button>
              <button
                type="button"
                className={`as-style-pill ${style === 'east' ? 'active' : ''}`}
                onClick={() => setStyle('east')}
                title="East Indian Style"
              >
                East
              </button>
            </div>
          )}

          <div className="as-chart-actions-group">
            <button
              type="button"
              className={`as-action-icon-btn ${showDegrees ? 'active' : ''}`}
              onClick={() => setShowDegrees(!showDegrees)}
              title={showDegrees ? 'Hide Degrees' : 'Show Degrees'}
            >
              <i className="fas fa-superscript"></i>
            </button>
            <button
              type="button"
              className="as-action-icon-btn"
              onClick={downloadPNG}
              title="Download High-Res PNG"
            >
              <i className="fas fa-file-image"></i>
            </button>
            <button
              type="button"
              className="as-action-icon-btn"
              onClick={downloadSVG}
              title="Download Vector SVG"
            >
              <i className="fas fa-vector-square"></i>
            </button>
            {onOpenModal && (
              <button
                type="button"
                className="as-action-icon-btn"
                onClick={() => onOpenModal({ title, houses, planets, lagnaSignNumber, style, showDegrees })}
                title="Full Screen View"
              >
                <i className="fas fa-expand-alt"></i>
              </button>
            )}
          </div>
        </div>
      </div>

      <div
        className="as-chart-svg-wrap"
        ref={chartRef}
        onClick={() => onOpenModal && onOpenModal({ title, houses, planets, lagnaSignNumber, style, showDegrees })}
        title="Click to view in full screen"
      >
        <span className="as-svg-top-hint">
          <i className="fas fa-expand-arrows-alt"></i> Click chart for full screen
        </span>

        {style === 'north' && (
          <NorthIndianChart
            houses={houses}
            lagnaSignNumber={lagnaSignNumber}
            showDegrees={showDegrees}
            title={title}
          />
        )}
        {style === 'south' && (
          <SouthIndianChart
            planets={planets}
            lagnaSignNumber={lagnaSignNumber}
            showDegrees={showDegrees}
            title={title}
          />
        )}
        {style === 'east' && (
          <EastIndianChart
            planets={planets}
            lagnaSignNumber={lagnaSignNumber}
            showDegrees={showDegrees}
            title={title}
          />
        )}
      </div>
    </div>
  );
}
