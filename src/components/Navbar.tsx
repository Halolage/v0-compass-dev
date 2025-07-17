import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-ginny-dark/80 backdrop-blur-md border-b border-ginny-teal/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="h-8 w-8 rounded-full bg-gradient-to-r from-ginny-teal to-ginny-green animate-pulse-glow"></span>
            <span className="text-2xl font-bold text-white glow-text">COMPASS</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-white hover:text-ginny-teal transition-colors">Home</Link>
            <Link to="/internal-dashboard" className="text-white hover:text-ginny-teal transition-colors">Dashboard</Link>
            {/* <Link to="/analytics" className="text-white hover:text-ginny-teal transition-colors">Analytics</Link>
            <Link to="/routes" className="text-white hover:text-ginny-teal transition-colors">Bus Routes</Link> */}
            <Button className="bg-gradient-to-r from-ginny-teal to-ginny-green text-black font-semibold hover:opacity-90 transition-opacity">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-ginny-teal"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-ginny-blue/95 backdrop-blur-md">
          <div className="px-4 py-4 space-y-4">
            <Link 
              to="/" 
              className="block text-white hover:text-ginny-teal transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/internal-dashboard" 
              className="block text-white hover:text-ginny-teal transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Dashboard
            </Link>
            {/* <Link 
              to="/analytics" 
              className="block text-white hover:text-ginny-teal transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Analytics
            </Link>
            <Link 
              to="/routes" 
              className="block text-white hover:text-ginny-teal transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Bus Routes
            </Link> */}
            <Button className="w-full bg-gradient-to-r from-ginny-teal to-ginny-green text-black font-semibold hover:opacity-90 transition-opacity">
              Get Started
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;