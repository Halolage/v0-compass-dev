"use client";

import React from 'react';
import Plot from 'react-plotly.js';
import type { Layout, Config, Data, PlotData } from 'plotly.js'; // Added PlotData

interface PlotlyChartProps {
  type: 'line' | 'bar' | 'scatter' | 'pie' | 'heatmap';
  data: Data[];
  layout?: Partial<Layout>;
  config?: Partial<Config>;
  className?: string;
}

const PlotlyChart: React.FC<PlotlyChartProps> = ({
  type,
  data,
  layout = {},
  config = {},
  className = ''
}) => {
  // Default dark theme for Plotly
  const defaultLayout: Partial<Layout> = {
    paper_bgcolor: 'rgba(10, 31, 59, 0.5)',
    plot_bgcolor: 'rgba(10, 31, 59, 0.2)',
    font: {
      color: '#ffffff'
    },
    margin: {
      l: 50,
      r: 30,
      t: 30,
      b: 50
    },
    xaxis: {
      gridcolor: 'rgba(255, 255, 255, 0.1)',
      zerolinecolor: 'rgba(255, 255, 255, 0.3)'
    },
    yaxis: {
      gridcolor: 'rgba(255, 255, 255, 0.1)',
      zerolinecolor: 'rgba(255, 255, 255, 0.3)'
    },
    autosize: true,
    ...layout
  };

  const defaultConfig: Partial<Config> = {
    responsive: true,
    displayModeBar: false,
    ...config
  };

  // Add color for all traces if not specified
  const coloredData = data.map((trace, index) => {
    const colors = ['#00c6ff', '#00ff7f', '#ff9d5c', '#7e69AB', '#ff4040'];
    const defaultColor = colors[index % colors.length];

    // Cast to PlotData to access common properties like line and marker
    const plotTrace = trace as Partial<PlotData>;

    return {
      ...trace,
      line: {
        ...plotTrace.line,
        color: plotTrace.line?.color || defaultColor
      },
      marker: {
        ...plotTrace.marker,
        color: plotTrace.marker?.color || defaultColor
      }
    };
  });

  return (
    <div className={`glass-card p-2 ${className}`}>
      <Plot
        data={coloredData}
        layout={defaultLayout}
        config={defaultConfig}
        className="w-full h-full"
        useResizeHandler={true}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default PlotlyChart;