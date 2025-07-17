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
    <div className="glass-card p-2 text-center border border-ginny-teal/30">
      <p className="text-gray-400 text-xs uppercase tracking-wider mb-0">{title}</p>
      <div className="flex items-center justify-center space-x-1 mb-0.5"> {/* Reduced space-x-2 to space-x-1 and mb-1 to mb-0.5 */}
        <span className="text-xl font-bold text-white">{value}</span>
        <div className="w-5 h-5 rounded-full flex items-center justify-center"> {/* Reduced w-6 h-6 to w-5 h-5 */}
          {icon}
        </div>
      </div>
      <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${statusBgClass} ${statusColorClass}`}> {/* Reduced px-2 py-1 to px-1.5 py-0.5 */}
        {status}
      </span>
    </div>
  );
};

export default HealthStatusCard;