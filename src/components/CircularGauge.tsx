
import React from 'react';

interface CircularGaugeProps {
  value: number;
  maxValue: number;
  label: React.ReactNode;
  unit?: string;
  size?: 'small' | 'medium' | 'large';
}

const CircularGauge: React.FC<CircularGaugeProps> = ({ 
  value, 
  maxValue, 
  label, 
  unit = '', 
  size = 'medium' 
}) => {
  const percentage = (value / maxValue) * 100;
  const circumference = 2 * Math.PI * 150; // 70 is the radius of the circle
  const strokeDashoffset = circumference - (circumference * percentage) / 100;
  
  const sizeClasses = {
    small: {
      container: "w-28 h-28",
      text: "text-xl",
      label: "text-xs",
      unit: "text-xs"
    },
    medium: {
      container: "w-36 h-36",
      text: "text-3xl",
      label: "text-sm",
      unit: "text-sm"
    },
    large: {
      container: "w-48 h-48",
      text: "text-4xl",
      label: "text-base",
      unit: "text-base"
    }
  };

  const getColorClass = () => {
    if (percentage > 75) return "stroke-ginny-green";
    if (percentage > 50) return "stroke-ginny-teal";
    if (percentage > 25) return "stroke-ginny-orange";
    return "stroke-ginny-red";
  };

  return (
    <div className={`relative ${sizeClasses[size].container} mx-auto`}>
      <svg className="circular-progress w-full h-full" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r="70" />
        <circle 
          cx="80" 
          cy="80" 
          r="70" 
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className={getColorClass()}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className={`${sizeClasses[size].label} text-ginny-teal mb-1`}>{label}</p>
        <div className="flex items-baseline">
          <span className={`${sizeClasses[size].text} font-bold text-white glow-text`}>
            {value.toLocaleString()}
          </span>
          {unit && (
            <span className={`${sizeClasses[size].unit} text-gray-400 ml-1`}>
              {unit}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default CircularGauge;
