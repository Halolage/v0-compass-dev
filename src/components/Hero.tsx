
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <div className="relative min-h-[90vh] flex items-center">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-ginny-teal/10 rounded-full filter blur-3xl animate-float"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-ginny-green/10 rounded-full filter blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-ginny-purple/10 rounded-full filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Next Generation <span className="text-transparent bg-clip-text bg-gradient-to-r from-ginny-teal to-ginny-green glow-text">Bus Analytics</span> Platform
              </h1>
              <p className="mt-6 text-xl text-gray-300">
                Real-time monitoring and analytics for modern public transportation fleets. Optimize routes, improve efficiency, and enhance passenger experience.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Button asChild className="bg-gradient-to-r from-ginny-teal to-ginny-green text-black text-lg font-semibold px-8 py-6 rounded-lg hover:opacity-90 transition-opacity">
                <Link to="/cjb-dashboard">
                  Explore Dashboard
                </Link>
              </Button>
              <Button asChild variant="outline" className="text-ginny-teal border-ginny-teal hover:text-ginny-teal hover:bg-ginny-teal/10 text-lg font-semibold px-8 py-6 rounded-lg">
                <a href="#features">
                  Learn More
                </a>
              </Button>
            </div>
            
            {/* <div className="pt-4 flex items-center space-x-6">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-ginny-blue border-2 border-ginny-teal flex items-center justify-center text-white">
                    {i}
                  </div>
                ))}
              </div>
              <p className="text-gray-400">
                Trusted by <span className="text-white font-semibold">500+</span> transit companies worldwide
              </p>
            </div> */}
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-radial from-ginny-teal/30 to-transparent opacity-70 blur-3xl"></div>
            <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="data-stream-bg h-full"></div>
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-48 h-48 rounded-full bg-ginny-blue/50 border-4 border-ginny-teal flex items-center justify-center mb-6 animate-pulse-glow">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-white glow-text">98.5%</div>
                    <div className="text-sm text-ginny-teal mt-1">On-time Performance</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="bg-ginny-blue/30 p-3 rounded-lg border border-ginny-teal/30">
                    <div className="text-2xl font-bold text-white">245</div>
                    <div className="text-xs text-gray-400">Active Buses</div>
                  </div>
                  <div className="bg-ginny-blue/30 p-3 rounded-lg border border-ginny-teal/30">
                    <div className="text-2xl font-bold text-white">12.5K</div>
                    <div className="text-xs text-gray-400">Daily Passengers</div>
                  </div>
                  <div className="bg-ginny-blue/30 p-3 rounded-lg border border-ginny-teal/30">
                    <div className="text-2xl font-bold text-white">89%</div>
                    <div className="text-xs text-gray-400">Fuel Efficiency</div>
                  </div>
                  <div className="bg-ginny-blue/30 p-3 rounded-lg border border-ginny-teal/30">
                    <div className="text-2xl font-bold text-white">42</div>
                    <div className="text-xs text-gray-400">Routes Optimized</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
