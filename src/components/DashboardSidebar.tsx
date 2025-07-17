import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BarChart, Map, Settings, LogOut, Activity ,Cpu, ChevronLeft, ChevronRight} from 'lucide-react';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  to: string;
  isActive: boolean;
  isCollapsed: boolean; // New prop for conditional rendering
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, to, isActive, isCollapsed }) => {
  return (
    <Link
      to={to}
      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
        isActive 
          ? 'bg-ginny-teal/20 text-ginny-teal' 
          : 'text-gray-400 hover:bg-ginny-blue/30 hover:text-white'
      } ${isCollapsed ? 'justify-center' : ''}`}
    >
      <span className="text-xl">{icon}</span>
      {!isCollapsed && <span>{label}</span>} {/* Conditionally render label */}
    </Link>
  );
};

const DashboardSidebar = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [isCollapsed, setIsCollapsed] = useState(false); // State for collapse

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className={`h-screen bg-ginny-blue/30 backdrop-blur-md border-r border-ginny-teal/30 flex flex-col transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      <div className={`p-6 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        {!isCollapsed && (
          <Link to="/" className="flex items-center space-x-2">
            <span className="h-8 w-8 rounded-full bg-gradient-to-r from-ginny-teal to-ginny-green"></span>
            <span className="text-xl font-bold text-white">COMPASS</span>
          </Link>
        )}
        <button onClick={toggleSidebar} className="p-2 text-ginny-teal hover:bg-ginny-teal/10 rounded-md">
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>
      
      <div className="flex-1 px-3 py-4 space-y-2">
        <NavItem 
          icon={<LayoutDashboard size={20} />} 
          label="Dashboard" 
          to="/dashboard" 
          isActive={currentPath === '/dashboard'} 
          isCollapsed={isCollapsed}
        />
        <NavItem 
          icon={<BarChart size={20} />} 
          label="Analytics" 
          to="/analytics" 
          isActive={currentPath === '/analytics'} 
          isCollapsed={isCollapsed}
        />
        <NavItem 
          icon={<Map size={20} />} 
          label="Bus Routes" 
          to="/routes" 
          isActive={currentPath === '/routes'} 
          isCollapsed={isCollapsed}
        />
        <NavItem 
          icon={<Activity size={20} />} 
          label="Condition Monitoring" 
          to="/condition-monitoring" 
          isActive={currentPath === '/condition-monitoring'} 
          isCollapsed={isCollapsed}
        />
        <NavItem 
          icon={<Cpu size={20} />} 
          label="CJB Monitoring" 
          to="/cjb-monitoring" 
          isActive={currentPath === '/cjb-monitoring'} 
          isCollapsed={isCollapsed}
        />
        <NavItem 
          icon={<Cpu size={20} />} 
          label="CJB Dashboard" 
          to="/cjb-dashboard" 
          isActive={currentPath === '/cjb-dashboard'} 
          isCollapsed={isCollapsed}
        />
        <NavItem 
          icon={<LayoutDashboard size={20} />} 
          label="Internal Dashboard" 
          to="/internal-dashboard" 
          isActive={currentPath === '/internal-dashboard'} 
          isCollapsed={isCollapsed}
        />
      </div>
      
      <div className="px-3 py-4 border-t border-ginny-teal/20 space-y-2">
        {/* Settings and Logout items can also be made collapsible if needed */}
      </div>
    </div>
  );
};

export default DashboardSidebar;