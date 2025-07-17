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
    <div className="glass-card p-2 text-center border border-ginny-teal/30"> {/* Reduced p-3 to p-2 */}
      <p className="text-gray-400 text-xs uppercase tracking-wider mb-0">{title}</p> {/* Reduced mb-1 to mb-0 */}
      <div className="flex items-center justify-center space-x-2 mb-1"> {/* Reduced mb-2 to mb-1 */}
        <span className="text-xl font-bold text-white">{value}</span> {/* Changed from text-2xl to text-xl */}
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