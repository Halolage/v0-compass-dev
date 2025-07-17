"use client";

import React from 'react';

interface HealthStatusCardProps {
  title: string;
  value: string | number;
  status: 'Fault' | 'Alert';
  icon: React.ReactNode;
}

const HealthStatusCard: React.FC<HealthStatusCardProps> = ({ title, value, status, icon }) => {
  const statusColorClass = status === 'Fault' ? 'text-ginny-red' : 'text-ginny-orange';
  const statusBgClass = status === 'Fault' ? 'bg-ginny-red/20' : 'bg-ginny-orange/20';

  return (
    <div className="glass-card p-3 text-center border border-ginny-teal/30">
      <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">{title}</p>
      <div className="flex items-center justify-center space-x-2 mb-2">
        <span className="text-2xl font-bold text-white">{value}</span> {/* Reduced from text-3xl to text-2xl */}
        <div className="w-6 h-6 rounded-full flex items-center justify-center">
          {icon}
        </div>
      </div>
      <span className={`text-xs font-medium px-2 py-1 rounded-full ${statusBgClass} ${statusColorClass}`}>
        {status}
      </span>
    </div>
  );
};

export default HealthStatusCard;