
import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ 
  label, 
  value, 
  icon 
}: { 
  label: string; 
  value: string; 
  icon?: React.ReactNode 
}) => {
  return (
    <div className="glass-card p-6 text-center">
      {icon && <div className="mb-4 text-ginny-teal">{icon}</div>}
      <div className="text-3xl md:text-4xl font-bold text-white glow-text">{value}</div>
      <div className="text-gray-400 mt-2">{label}</div>
    </div>
  );
};

const StatsSection = () => {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-ginny-teal/20 rounded-full opacity-20"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-ginny-teal/30 rounded-full opacity-30"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-ginny-teal/40 rounded-full opacity-40"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Making Public Transportation <span className="text-transparent bg-clip-text bg-gradient-to-r from-ginny-teal to-ginny-green">Smarter</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            value="98.7%" 
            label="On-time Arrival Rate" 
          />
          <StatCard 
            value="15M+" 
            label="Passengers Monthly" 
          />
          <StatCard 
            value="500+" 
            label="Transit Companies" 
          />
          <StatCard 
            value="32%" 
            label="Fuel Savings" 
          />
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
