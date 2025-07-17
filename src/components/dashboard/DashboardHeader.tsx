"use client";

import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const DashboardHeader = () => {
  return (
    <header className="w-full h-16 border-b border-ginny-teal/30 px-6 flex items-center justify-between bg-ginny-dark/80 backdrop-blur-md">
      <div className="flex items-center space-x-4">
        <Link to="/" className="flex items-center space-x-2">
          <span className="h-8 w-8 rounded-full bg-gradient-to-r from-ginny-teal to-ginny-green animate-pulse-glow"></span>
          <span className="text-2xl font-bold text-white glow-text">COMPASS</span>
        </Link>
        <span className="text-gray-400 text-sm hidden md:block">
          Comprehensive Performance & Analysis for Bus Systems
        </span>
      </div>
      <div className="flex items-center space-x-4">
        <Button asChild variant="outline" className="border-ginny-teal text-ginny-teal hover:bg-ginny-teal/10 px-4 py-2 rounded-lg text-sm">
          <Link to="/condition-monitoring">
            CONDITION MONITORING
          </Link>
        </Button>
        <Button asChild variant="outline" className="border-ginny-purple text-ginny-purple hover:bg-ginny-purple/10 px-4 py-2 rounded-lg text-sm">
          <Link to="/dashboard">
            PREDICTIVE DASHBOARD
          </Link>
        </Button>
        <Button asChild className="bg-ginny-teal text-black font-semibold px-4 py-2 rounded-lg text-sm hover:opacity-90 transition-opacity">
          <Link to="/internal-dashboard">
            INTERNAL DASHBOARD
          </Link>
        </Button>
        <div className="flex items-center ml-4">
          <img src="/lovable-uploads/ask-me-icon.png" alt="Ask Me" className="h-12 w-auto" />
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;