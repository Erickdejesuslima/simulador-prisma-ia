import React, { useEffect, useRef } from 'react';
import { COLORS } from '../../constants';
import './Chart.css';

const Chart = ({ data }) => {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!data || data.length < 2) return;

    const chartData = data.length < 2 ? [data[0], data[0]] : data;

    const min = Math.min(...chartData);
    const max = Math.max(...chartData);
    const range = max - min || 1;
    const margin = range * 0.2;

    const getY = (val) => 95 - ((val - (min - margin)) / (range + margin * 2)) * 90;

    // Construir path do gráfico
    let pathD = `M 0,${getY(chartData[0])}`;

    for (let i = 1; i < chartData.length; i++) {
      const x = (i / (chartData.length - 1)) * 100;
      const y = getY(chartData[i]);
      pathD += ` L ${x},${y}`;
    }

    // Atualizar elementos SVG
    const pathElement = svgRef.current?.querySelector('#chart-path');
    const areaElement = svgRef.current?.querySelector('#chart-area');
    const dotElement = svgRef.current?.querySelector('#chart-dot');

    if (pathElement) pathElement.setAttribute('d', pathD);
    if (areaElement) areaElement.setAttribute('d', `${pathD} L 100,100 L 0,100 Z`);
    if (dotElement) {
      dotElement.setAttribute('cx', 100);
      dotElement.setAttribute('cy', getY(chartData[chartData.length - 1]));
      dotElement.setAttribute('r', 5);
    }
  }, [data]);

  return (
    <div className="chart-container" style={{ background: '#10141a', borderRadius: 12, border: '1.5px solid #00C689', boxShadow: '0 2px 8px #0002', padding: 0, position: 'relative', height: 160, marginBottom: 18 }}>
      <svg
        ref={svgRef}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        {/* Grid vertical */}
        {[...Array(11)].map((_, i) => (
          <line key={i} x1={(i * 10)} y1="0" x2={(i * 10)} y2="100" stroke="#233040" strokeWidth="0.5" />
        ))}
        {/* Grid horizontal */}
        {[...Array(11)].map((_, i) => (
          <line key={i} x1="0" y1={(i * 10)} x2="100" y2={(i * 10)} stroke="#233040" strokeWidth="0.5" />
        ))}
        <defs>
          <linearGradient id="grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#00C689" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#00C689" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path id="chart-area" d="M0,100 L100,100" fill="url(#grad)" stroke="none" />
        <path id="chart-path" d="M0,100 L100,100" stroke="#00C689" strokeWidth="2" fill="none" />
        <circle id="chart-dot" cx="100" cy="100" r="0" fill="#00C689" />
      </svg>
    </div>
  );
};

export default Chart;