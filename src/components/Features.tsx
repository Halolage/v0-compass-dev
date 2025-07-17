
import React from 'react';
import { BarChart, Clock, Users, Map } from 'lucide-react';

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => {
  return (
    <div className="glass-card p-6 futuristic-border">
      <div className="w-12 h-12 rounded-full bg-ginny-teal/20 flex items-center justify-center text-ginny-teal mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
};

const Features = () => {
  return (
    <section id="features" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Advanced Bus Analytics Features
          </h2>
          <p className="text-gray-400 text-lg">
            Comprehensive tools to monitor, analyze, and optimize your public transportation fleet
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard 
            icon={<BarChart size={24} />}
            title="Real-time Analytics"
            description="Monitor key performance indicators and metrics in real-time to make data-driven decisions."
          />
          <FeatureCard 
            icon={<Clock size={24} />}
            title="Schedule Optimization"
            description="Improve on-time performance with AI-powered schedule optimization algorithms."
          />
          <FeatureCard 
            icon={<Users size={24} />}
            title="Passenger Insights"
            description="Track ridership patterns and passenger behavior to optimize capacity planning."
          />
          <FeatureCard 
            icon={<Map size={24} />}
            title="Route Planning"
            description="Design efficient routes that minimize fuel consumption and travel time."
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
