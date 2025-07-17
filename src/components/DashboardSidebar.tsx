import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BarChart, Map, Settings, LogOut, Activity ,Cpu} from 'lucide-react';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  to: string;
  isActive: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, to, isActive }) => {
  return (
    <Link
      to={to}
      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
        isActive 
          ? 'bg-ginny-teal/20 text-ginny-teal' 
          : 'text-gray-400 hover:bg-ginny-blue/30 hover:text-white'
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span>{label}</span>
    </Link>
  );
};

const DashboardSidebar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="w-64 h-screen bg-ginny-blue/30 backdrop-blur-md border-r border-ginny-teal/30 flex flex-col">
      <div className="p-6">
        <Link to="/" className="flex items-center space-x-2">
          <span className="h-8 w-8 rounded-full bg-gradient-to-r from-ginny-teal to-ginny-green"></span>
          <span className="text-xl font-bold text-white">COMPASS</span>
        </Link>
      </div>
      
      <div className="flex-1 px-3 py-4 space-y-2">
        <NavItem 
          icon={<LayoutDashboard size={20} />} 
          label="Dashboard" 
          to="/dashboard" 
          isActive={currentPath === '/dashboard'} 
        />
        <NavItem 
          icon={<BarChart size={20} />} 
          label="Analytics" 
          to="/analytics" 
          isActive={currentPath === '/analytics'} 
        />
        <NavItem 
          icon={<Map size={20} />} 
          label="Bus Routes" 
          to="/routes" 
          isActive={currentPath === '/routes'} 
        />
        <NavItem 
          icon={<Activity size={20} />} 
          label="Condition Monitoring" 
          to="/condition-monitoring" 
          isActive={currentPath === '/condition-monitoring'} 
        />
        <NavItem 
          icon={<Cpu size={20} />} 
          label="CJB Monitoring" 
          to="/cjb-monitoring" 
          isActive={currentPath === '/cjb-monitoring'} 
        />
        <NavItem 
          icon={<Cpu size={20} />} 
          label="CJB Dashboard" 
          to="/cjb-dashboard" 
          isActive={currentPath === '/cjb-dashboard'} 
        />
        <NavItem 
          icon={<LayoutDashboard size={20} />} 
          label="Internal Dashboard" 
          to="/internal-dashboard" 
          isActive={currentPath === '/internal-dashboard'} 
        />
         {/* <NavItem 
          icon={<Activity size={20} />} 
          label="Velocity" 
          to="/velocity" 
          isActive={currentPath === '/velocity'} 
        /> */}
      </div>
      
      <div className="px-3 py-4 border-t border-ginny-teal/20 space-y-2">
        {/* <NavItem 
          icon={<Settings size={20} />} 
          label="Settings" 
          to="#" 
          isActive={false} 
        />
        <NavItem 
          icon={<LogOut size={20} />} 
          label="Logout" 
          to="/" 
          isActive={false} 
        /> */}
      </div>
    </div>
  );
};

export default DashboardSidebar;