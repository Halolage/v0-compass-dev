
import React, { useState } from 'react';
import DashboardSidebar from '@/components/DashboardSidebar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Filter } from 'lucide-react';

interface RouteProps {
  id: string;
  name: string;
  startPoint: string;
  endPoint: string;
  stops: number;
  distance: number;
  avgTime: string;
  status: 'active' | 'inactive' | 'modified';
}

const routesData: RouteProps[] = [
  { id: 'R01', name: 'Downtown Express', startPoint: 'Central Station', endPoint: 'Business District', stops: 8, distance: 12.5, avgTime: '35 min', status: 'active' },
  { id: 'R02', name: 'Airport Shuttle', startPoint: 'Central Station', endPoint: 'International Airport', stops: 5, distance: 18.2, avgTime: '45 min', status: 'active' },
  { id: 'R03', name: 'University Line', startPoint: 'Downtown', endPoint: 'University Campus', stops: 12, distance: 10.8, avgTime: '40 min', status: 'active' },
  { id: 'R04', name: 'Harbor Route', startPoint: 'South Terminal', endPoint: 'Harbor View', stops: 9, distance: 14.3, avgTime: '38 min', status: 'modified' },
  { id: 'R05', name: 'Industrial Park', startPoint: 'East Station', endPoint: 'Industrial Zone', stops: 6, distance: 8.7, avgTime: '25 min', status: 'inactive' },
  { id: 'R06', name: 'Coastal Line', startPoint: 'Central Hub', endPoint: 'Beach Terminal', stops: 15, distance: 22.5, avgTime: '55 min', status: 'active' },
  { id: 'R07', name: 'Shopping Express', startPoint: 'Central Station', endPoint: 'Mall Complex', stops: 7, distance: 9.3, avgTime: '30 min', status: 'active' },
  { id: 'R08', name: 'Hospital Route', startPoint: 'North Terminal', endPoint: 'Medical Center', stops: 10, distance: 11.2, avgTime: '42 min', status: 'active' },
];

const BusRoutes = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredRoutes, setFilteredRoutes] = useState(routesData);

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setFilteredRoutes(routesData);
      return;
    }
    
    const filtered = routesData.filter(route => 
      route.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
      route.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.startPoint.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.endPoint.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    setFilteredRoutes(filtered);
  };

  const filterByStatus = (status: 'all' | 'active' | 'inactive' | 'modified') => {
    if (status === 'all') {
      setFilteredRoutes(routesData);
      return;
    }
    
    const filtered = routesData.filter(route => route.status === status);
    setFilteredRoutes(filtered);
  };

  const getStatusClass = (status: 'active' | 'inactive' | 'modified') => {
    switch (status) {
      case 'active':
        return 'bg-ginny-green/20 text-ginny-green';
      case 'inactive':
        return 'bg-ginny-red/20 text-ginny-red';
      case 'modified':
        return 'bg-ginny-orange/20 text-ginny-orange';
    }
  };

  const getStatusText = (status: 'active' | 'inactive' | 'modified') => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'inactive':
        return 'Inactive';
      case 'modified':
        return 'Modified';
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <DashboardSidebar />
      
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-white">Bus Routes</h1>
            <div className="text-sm text-ginny-teal">
              {filteredRoutes.length} routes found
            </div>
          </div>
          
          <div className="glass-card p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Input 
                  placeholder="Search routes, stops, or locations..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-ginny-blue/30 border-ginny-teal/30 text-white placeholder:text-gray-400"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              </div>
              
              <Button onClick={handleSearch} className="bg-ginny-teal text-black hover:bg-ginny-teal/90">
                Search
              </Button>
            </div>
            
            <div className="mt-4">
              <h3 className="text-sm font-medium text-gray-400 mb-2 flex items-center">
                <Filter size={16} className="mr-2" />
                Filter by status:
              </h3>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => filterByStatus('all')}
                  className="border-ginny-teal/30 text-gray-300 hover:bg-ginny-teal/10 hover:text-white"
                >
                  All Routes
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => filterByStatus('active')}
                  className="border-ginny-green/30 text-ginny-green hover:bg-ginny-green/10"
                >
                  Active
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => filterByStatus('modified')}
                  className="border-ginny-orange/30 text-ginny-orange hover:bg-ginny-orange/10"
                >
                  Modified
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => filterByStatus('inactive')}
                  className="border-ginny-red/30 text-ginny-red hover:bg-ginny-red/10"
                >
                  Inactive
                </Button>
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-ginny-teal/30">
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">Route ID</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">From</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">To</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">Stops</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">Distance</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">Avg. Time</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredRoutes.map(route => (
                  <tr 
                    key={route.id} 
                    className="border-b border-ginny-teal/10 hover:bg-ginny-blue/20 cursor-pointer"
                  >
                    <td className="px-4 py-4 text-white font-medium">{route.id}</td>
                    <td className="px-4 py-4 text-white">{route.name}</td>
                    <td className="px-4 py-4 text-gray-300">{route.startPoint}</td>
                    <td className="px-4 py-4 text-gray-300">{route.endPoint}</td>
                    <td className="px-4 py-4 text-gray-300">{route.stops}</td>
                    <td className="px-4 py-4 text-gray-300">{route.distance} km</td>
                    <td className="px-4 py-4 text-gray-300">{route.avgTime}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(route.status)}`}>
                        {getStatusText(route.status)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredRoutes.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-400">No routes found matching your search criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusRoutes;
