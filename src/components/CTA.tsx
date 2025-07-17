
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-ginny-teal/20 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-ginny-green/20 rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="glass-card p-12 futuristic-border max-w-5xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Transit System?
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
              Join hundreds of forward-thinking transit companies using Ginny to enhance their operations, improve passenger experience, and reduce costs.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button asChild className="bg-gradient-to-r from-ginny-teal to-ginny-green text-black font-semibold px-8 py-6 rounded-lg text-lg hover:opacity-90 transition-opacity">
                <Link to="/dashboard">
                  Get Started Now
                </Link>
              </Button>
              <Button asChild variant="outline" className="text-ginny-teal border-ginny-teal hover:text-ginny-teal hover:bg-ginny-teal/10 px-8 py-6 rounded-lg text-lg">
                <a href="#">
                  Schedule Demo
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
