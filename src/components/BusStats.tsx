
import React from 'react';

interface StatProps {
  label: string;
  value: string | number;
  colorClass?: string;
}

const Stat: React.FC<StatProps> = ({ label, value, colorClass = "text-ginny-teal" }) => {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-400">{label}</span>
      <span className={`font-bold ${colorClass}`}>{value}</span>
    </div>
  );
};

interface BusStatsProps {
  stats: {
    routeNumber: string;
    onTimePercentage: number;
    averageSpeed: number;
    passengerCount: number;
    fuelEfficiency: number;
    nextStop: string;
    status: 'on-time' | 'delayed' | 'ahead';
  };
}

const BusStats: React.FC<BusStatsProps> = ({ stats }) => {
  const statusColors = {
    'on-time': 'text-ginny-green',
    'delayed': 'text-ginny-red',
    'ahead': 'text-ginny-orange'
  };

  const statusText = {
    'on-time': 'On Time',
    'delayed': 'Delayed',
    'ahead': 'Ahead of Schedule'
  };

  return (
    <div className="glass-card p-4 space-y-3">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-white">Bus #{stats.routeNumber}</h3>
        <span className={`text-sm font-medium px-2 py-1 rounded-full ${stats.status === 'on-time' ? 'bg-ginny-green/20 text-ginny-green' : stats.status === 'delayed' ? 'bg-ginny-red/20 text-ginny-red' : 'bg-ginny-orange/20 text-ginny-orange'}`}>
          {statusText[stats.status]}
        </span>
      </div>
      
      <Stat label="On-time Performance" value={`${stats.onTimePercentage}%`} colorClass={stats.onTimePercentage > 85 ? "text-ginny-green" : stats.onTimePercentage > 70 ? "text-ginny-orange" : "text-ginny-red"} />
      <Stat label="Average Speed" value={`${stats.averageSpeed} km/h`} />
      <Stat label="Passenger Count" value={stats.passengerCount} />
      <Stat label="Fuel Efficiency" value={`${stats.fuelEfficiency} km/l`} />
      <Stat label="Next Stop" value={stats.nextStop} />
    </div>
  );
};

export default BusStats;
