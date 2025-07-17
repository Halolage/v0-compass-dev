import React, { useState, useEffect } from 'react';
import DashboardSidebar from '@/components/DashboardSidebar';
import DataCard from '@/components/DataCard';
import BusStats from '@/components/BusStats';
import CircularGauge from '@/components/CircularGauge';
import PlotlyChart from '@/components/PlotlyChart';
import { BarChart, Users, Clock, Fuel } from 'lucide-react';
import { generateBusData, generateBusRoutes, generatePassengerData } from '@/services/mockData';

const Dashboard = () => {
  const [busData, setBusData] = useState(generateBusData());
  const [busRoutes, setBusRoutes] = useState(generateBusRoutes());
  const [passengerData, setPassengerData] = useState(generatePassengerData());

  // Simulate real-time data updates every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setBusData(generateBusData());
      setBusRoutes(generateBusRoutes());
      setPassengerData(generatePassengerData());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const passengerChartData = [
    {
      x: passengerData.weekdayPassengers.map(d => d.x),
      y: passengerData.weekdayPassengers.map(d => d.y),
      type: 'scatter' as const, // Explicitly set type to 'scatter'
      mode: 'lines' as const,
      name: 'Weekday',
      line: {
        width: 3,
        shape: 'spline' as const,
        color: '#00c6ff'
      }
    },
    {
      x: passengerData.weekendPassengers.map(d => d.x),
      y: passengerData.weekendPassengers.map(d => d.y),
      type: 'scatter' as const, // Explicitly set type to 'scatter'
      mode: 'lines' as const,
      name: 'Weekend',
      line: {
        width: 3,
        shape: 'spline' as const,
        color: '#00ff7f'
      }
    }
  ];

  const passengerChartLayout = {
    title: 'Hourly Passenger Distribution',
    xaxis: {
      title: 'Hour of Day',
      tickvals: [0, 4, 8, 12, 16, 20, 23]
    },
    yaxis: {
      title: 'Number of Passengers'
    },
    legend: {
      orientation: 'h' as const, // Explicitly set orientation to 'h'
      y: -0.2
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <DashboardSidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-white">Transit Dashboard</h1>
            <div className="text-sm text-ginny-teal">
              Last updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <DataCard 
              title="Active Routes" 
              value={busData.activeRoutes} 
              icon={<BarChart size={24} />}
              change={{ value: 5.2, isPositive: true }}
            />
            <DataCard 
              title="Total Passengers" 
              value={busData.totalPassengers.toLocaleString()} 
              icon={<Users size={24} />}
              change={{ value: 3.8, isPositive: true }}
            />
            <DataCard 
              title="On-time Performance" 
              value={`${busData.onTimePerformance}%`} 
              icon={<Clock size={24} />}
              change={{ value: 2.3, isPositive: true }}
            />
            <DataCard 
              title="Fuel Efficiency" 
              value={`${busData.fuelEfficiency} km/l`} 
              icon={<Fuel size={24} />}
              change={{ value: 1.5, isPositive: true }}
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <PlotlyChart 
                type="line" 
                data={passengerChartData} 
                layout={passengerChartLayout}
                className="h-80"
              />
            </div>
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-6">System Performance</h3>
              <div className="space-y-6">
                <CircularGauge 
                  value={parseInt(busData.onTimePerformance)} 
                  maxValue={100} 
                  label={<div style={{ textAlign: 'center' }}>On-time<br />Performance</div>} 
                  unit="%" 
                  size="small"
                />
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-ginny-blue/30 p-3 rounded-lg border border-ginny-teal/30 text-center">
                    <CircularGauge 
                      value={busData.activeRoutes} 
                      maxValue={100} 
                      label="Routes" 
                      size="small" 
                    />
                  </div>
                  <div className="bg-ginny-blue/30 p-3 rounded-lg border border-ginny-teal/30 text-center">
                    <CircularGauge 
                      value={parseFloat(busData.fuelEfficiency)} 
                      maxValue={20} 
                      label="Fuel" 
                      unit="km/l" 
                      size="small" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-white mb-4">Active Bus Routes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {busRoutes.map(route => (
                <BusStats key={route.id} stats={route} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;