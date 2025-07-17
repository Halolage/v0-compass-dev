import React from 'react';
import DashboardSidebar from '@/components/DashboardSidebar';
import PlotlyChart from '@/components/PlotlyChart';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { generateRoutePerformanceData, generateFuelData, generatePassengerData } from '@/services/mockData';

const Analytics = () => {
  const routePerformance = generateRoutePerformanceData();
  const fuelData = generateFuelData();
  const passengerData = generatePassengerData();
  
  const routePerformanceData = [
    {
      x: routePerformance.map(d => d.route),
      y: routePerformance.map(d => d.onTime),
      name: 'On Time',
      type: 'bar' as const, // Explicitly set type to 'bar'
      marker: {
        color: '#00ff7f'
      }
    },
    {
      x: routePerformance.map(d => d.route),
      y: routePerformance.map(d => d.delayed),
      name: 'Delayed',
      type: 'bar' as const, // Explicitly set type to 'bar'
      marker: {
        color: '#ff9d5c'
      }
    },
    {
      x: routePerformance.map(d => d.route),
      y: routePerformance.map(d => d.canceled),
      name: 'Canceled',
      type: 'bar' as const, // Explicitly set type to 'bar'
      marker: {
        color: '#ff4040'
      }
    }
  ];

  const fuelConsumptionData = [
    {
      x: fuelData.consumption.map(d => d.month),
      y: fuelData.consumption.map(d => d.consumption),
      type: 'bar' as const, // Explicitly set type to 'bar'
      name: 'Fuel Consumption (L)',
      marker: {
        color: '#00c6ff'
      }
    }
  ];
  
  const fuelEfficiencyData = [
    {
      x: fuelData.efficiency.map(d => d.month),
      y: fuelData.efficiency.map(d => d.efficiency),
      type: 'scatter' as const, // Explicitly set type to 'scatter'
      mode: 'lines+markers' as const,
      name: 'Efficiency (km/L)',
      line: {
        width: 3,
        color: '#00ff7f'
      },
      marker: {
        size: 8
      }
    }
  ];

  const passengerHeatmapData = [
    {
      z: [
        [12, 25, 50, 80, 67, 34, 10], // Monday
        [10, 20, 45, 75, 70, 40, 15], // Tuesday
        [15, 30, 55, 85, 65, 35, 12], // Wednesday
        [14, 28, 52, 78, 68, 38, 13], // Thursday
        [16, 35, 60, 90, 75, 45, 20], // Friday
        [8, 15, 35, 65, 55, 30, 10],  // Saturday
        [5, 10, 25, 45, 40, 20, 8]    // Sunday
      ],
      x: ['6-9 AM', '9-12 PM', '12-3 PM', '3-6 PM', '6-9 PM', '9-12 AM', '12-6 AM'],
      y: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      type: 'heatmap' as const, // Explicitly set type to 'heatmap'
      colorscale: [
        [0, 'rgba(0, 40, 70, 0.8)'],
        [0.25, 'rgba(0, 80, 140, 0.8)'],
        [0.5, 'rgba(0, 120, 190, 0.8)'],
        [0.75, 'rgba(0, 160, 230, 0.8)'],
        [1, 'rgba(0, 200, 255, 0.8)']
      ] as [number, string][] // Explicitly cast to the correct tuple type
    }
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      <DashboardSidebar />
      
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-white">Analytics</h1>
            <div className="text-sm text-ginny-teal">
              Last updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
          
          <Tabs defaultValue="performance" className="w-full">
            <TabsList className="mb-6 bg-ginny-blue/30 border border-ginny-teal/30 p-1 w-full grid grid-cols-3">
              <TabsTrigger value="performance" className="data-[state=active]:bg-ginny-teal/20 data-[state=active]:text-ginny-teal">
                Route Performance
              </TabsTrigger>
              <TabsTrigger value="fuel" className="data-[state=active]:bg-ginny-teal/20 data-[state=active]:text-ginny-teal">
                Fuel Metrics
              </TabsTrigger>
              <TabsTrigger value="passengers" className="data-[state=active]:bg-ginny-teal/20 data-[state=active]:text-ginny-teal">
                Passenger Flow
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="performance" className="mt-0">
              <div className="glass-card p-6 mb-8">
                <h2 className="text-xl font-semibold text-white mb-4">Route Performance Analysis</h2>
                <PlotlyChart 
                  type="bar" 
                  data={routePerformanceData} 
                  layout={{
                    barmode: 'stack',
                    title: 'Route Performance Metrics (Last 30 Days)',
                    xaxis: { title: 'Route Number' },
                    yaxis: { title: 'Number of Trips' }
                  }}
                  className="h-96"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-card p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Performance Insights</h3>
                  <div className="space-y-4 text-gray-300">
                    <p>• Route R04 has the highest on-time performance at 89%</p>
                    <p>• Route R02 shows the most delays with 18% of trips delayed</p>
                    <p>• Overall system performance improved by 3.2% compared to previous month</p>
                    <p>• Peak hour (4-6 PM) shows the most significant delays</p>
                  </div>
                </div>
                
                <div className="glass-card p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Recommendations</h3>
                  <div className="space-y-4 text-gray-300">
                    <p>• Review Route R02 schedule to address consistent delays</p>
                    <p>• Consider adding additional buses during 4-6 PM peak</p>
                    <p>• Routes R01 and R05 are candidates for schedule optimization</p>
                    <p>• Implement driver training for Route R06 to reduce incidents</p>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="fuel" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="glass-card p-6">
                  <h2 className="text-xl font-semibold text-white mb-4">Monthly Fuel Consumption</h2>
                  <PlotlyChart 
                    type="bar" 
                    data={fuelConsumptionData} 
                    layout={{
                      title: 'Fuel Consumption by Month',
                      xaxis: { title: 'Month' },
                      yaxis: { title: 'Consumption (Liters)' }
                    }}
                    className="h-80"
                  />
                </div>
                
                <div className="glass-card p-6">
                  <h2 className="text-xl font-semibold text-white mb-4">Fuel Efficiency Trends</h2>
                  <PlotlyChart 
                    type="line" 
                    data={fuelEfficiencyData} 
                    layout={{
                      title: 'Average Fuel Efficiency by Month',
                      xaxis: { title: 'Month' },
                      yaxis: { title: 'Efficiency (km/L)' }
                    }}
                    className="h-80"
                  />
                </div>
              </div>
              
              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Fuel Efficiency Analysis</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4 text-gray-300">
                    <p>• Overall fuel efficiency improved by 5.3% over the past year</p>
                    <p>• Winter months (Dec-Feb) show 12% lower efficiency</p>
                    <p>• Bus fleet upgrade resulted in 8.2% efficiency gain</p>
                    <p>• Route optimization reduced total fuel consumption by 15.4%</p>
                  </div>
                  
                  <div className="space-y-4 text-gray-300">
                    <p>• Driver training program reduced idle time by 22%</p>
                    <p>• Electric buses show 65% lower operational costs</p>
                    <p>• Hybrid buses perform best on routes with frequent stops</p>
                    <p>• Preventive maintenance improved efficiency by 3.8%</p>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="passengers" className="mt-0">
              <div className="glass-card p-6 mb-8">
                <h2 className="text-xl font-semibold text-white mb-4">Passenger Flow Analysis</h2>
                <PlotlyChart 
                  type="heatmap" 
                  data={passengerHeatmapData}
                  layout={{
                    title: 'Passenger Volume by Day and Time',
                    xaxis: { title: 'Time of Day' },
                    yaxis: { title: 'Day of Week' }
                  }}
                  className="h-96"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Peak Hours</h3>
                  <div className="space-y-4 text-gray-300">
                    <p>• Weekday afternoon peak (3-6 PM) has highest ridership</p>
                    <p>• Monday morning shows 12% higher volume than other weekdays</p>
                    <p>• Friday evening peak starts earlier (2:30 PM)</p>
                    <p>• Weekend patterns differ significantly from weekdays</p>
                  </div>
                </div>
                
                <div className="glass-card p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Demographics</h3>
                  <div className="space-y-4 text-gray-300">
                    <p>• Student ridership highest during 7-9 AM and 3-5 PM</p>
                    <p>• Senior citizen usage peaks between 10 AM-2 PM</p>
                    <p>• Weekend ridership skews toward 20-35 age demographic</p>
                    <p>• Tourist usage highest on Saturday afternoons</p>
                  </div>
                </div>
                
                <div className="glass-card p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Capacity Planning</h3>
                  <div className="space-y-4 text-gray-300">
                    <p>• Routes R03 and R07 frequently exceed 90% capacity</p>
                    <p>• Early morning capacity utilization below 30%</p>
                    <p>• Special events increase volume by average 45%</p>
                    <p>• School holidays reduce morning peak by 18%</p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Analytics;