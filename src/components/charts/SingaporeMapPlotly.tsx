"use client";

import React from 'react';
import PlotlyChart from '@/components/PlotlyChart';
import type { Layout } from 'plotly.js';

interface SingaporeMapPlotlyProps {
  className?: string;
}

const SingaporeMapPlotly: React.FC<SingaporeMapPlotlyProps> = ({ className }) => {
  const layout: Partial<Layout> = {
    images: [
      {
        source: "/lovable-uploads/singapore-map.png",
        xref: "paper",
        yref: "paper",
        x: 0,
        y: 1,
        sizex: 1,
        sizey: 1,
        sizing: "stretch",
        layer: "below",
        opacity: 1
      }
    ],
    xaxis: {
      visible: false,
      range: [0, 1]
    },
    yaxis: {
      visible: false,
      range: [0, 1]
    },
    margin: { l: 0, r: 0, t: 0, b: 0 },
    paper_bgcolor: 'transparent',
    plot_bgcolor: 'transparent',
    showlegend: false,
    annotations: [],
  };

  return (
    <PlotlyChart
      type="scatter"
      data={[]} // No data points initially, just the background image
      layout={layout}
      className={className}
    />
  );
};

export default SingaporeMapPlotly;