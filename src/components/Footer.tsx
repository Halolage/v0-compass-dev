
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-ginny-blue/30 backdrop-blur-md border-t border-ginny-teal/30 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <span className="h-8 w-8 rounded-full bg-gradient-to-r from-ginny-teal to-ginny-green"></span>
              <span className="text-xl font-bold text-white">COMPASS</span>
            </Link>
            <p className="text-gray-400">
              Next-generation bus transport analytics and monitoring platform.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/dashboard" className="hover:text-ginny-teal transition-colors">Dashboard</Link></li>
              <li><Link to="/analytics" className="hover:text-ginny-teal transition-colors">Analytics</Link></li>
              <li><Link to="/routes" className="hover:text-ginny-teal transition-colors">Bus Routes</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Placeholder</h4>
            {/* <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-ginny-teal transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-ginny-teal transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-ginny-teal transition-colors">Blog</a></li>
            </ul> */}
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-ginny-teal transition-colors">About Us</a></li>

            </ul>
          </div>
        </div>
        
        <div className="border-t border-ginny-teal/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Ginny Transport Systems. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
   
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
