
import React from 'react';

interface DataCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  change?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

const DataCard: React.FC<DataCardProps> = ({ 
  title, 
  value, 
  icon, 
  change,
  className = "" 
}) => {
  return (
    <div className={`glass-card p-4 ${className}`}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-gray-400 text-sm uppercase tracking-wider">{title}</h3>
          <p className="text-2xl font-bold text-white mt-1 glow-text">{value}</p>
          
          {change && (
            <div className={`flex items-center mt-2 ${change.isPositive ? 'text-ginny-green' : 'text-ginny-red'}`}>
              <span className="text-sm">
                {change.isPositive ? '+' : ''}{change.value}%
              </span>
            </div>
          )}
        </div>
        
        {icon && (
          <div className="text-ginny-teal">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};

export default DataCard;
