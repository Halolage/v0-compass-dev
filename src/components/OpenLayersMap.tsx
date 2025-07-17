"use client";

import React, { useRef, useEffect } from 'react';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import Feature from 'ol/Feature';
import Point from 'ol/geom/Point';
import { fromLonLat } from 'ol/proj';
import Style from 'ol/style/Style';
import CircleStyle from 'ol/style/Circle';
import Fill from 'ol/style/Fill';
import Stroke from 'ol/style/Stroke';

interface MapPoint {
  id: string;
  lon: number;
  lat: number;
  color?: string; // Optional color for the point
}

interface OpenLayersMapProps {
  center: [number, number]; // [longitude, latitude]
  zoom: number;
  points?: MapPoint[];
  className?: string;
}

const OpenLayersMap: React.FC<OpenLayersMapProps> = ({ center, zoom, points = [], className }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const olMap = useRef<Map | null>(null);
  const vectorSource = useRef<VectorSource>(new VectorSource());

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map only once
    if (!olMap.current) {
      olMap.current = new Map({
        target: mapRef.current,
        layers: [
          new TileLayer({
            source: new OSM(),
          }),
          new VectorLayer({
            source: vectorSource.current,
            style: new Style({
              image: new CircleStyle({
                radius: 6,
                fill: new Fill({ color: 'rgba(0, 198, 255, 0.7)' }), // Default teal color
                stroke: new Stroke({ color: 'rgba(0, 198, 255, 1)', width: 2 }),
              }),
            }),
          }),
        ],
        view: new View({
          center: fromLonLat(center),
          zoom: zoom,
        }),
      });
    }

    // Update points whenever the points prop changes
    vectorSource.current.clear();
    points.forEach(point => {
      const feature = new Feature({
        geometry: new Point(fromLonLat([point.lon, point.lat])),
      });
      // Apply custom color if provided
      if (point.color) {
        feature.setStyle(new Style({
          image: new CircleStyle({
            radius: 6,
            fill: new Fill({ color: point.color }),
            stroke: new Stroke({ color: point.color, width: 2 }),
          }),
        }));
      }
      vectorSource.current.addFeature(feature);
    });

    // Clean up map on unmount
    return () => {
      if (olMap.current) {
        olMap.current.setTarget(undefined);
        olMap.current = null;
      }
    };
  }, [center, zoom, points]); // Re-run effect if center, zoom, or points change

  return <div ref={mapRef} className={`w-full h-full ${className}`} />;
};

export default OpenLayersMap;