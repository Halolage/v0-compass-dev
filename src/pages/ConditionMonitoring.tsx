
import React from 'react';
import DashboardSidebar from '@/components/DashboardSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import DataCard from '@/components/DataCard';
import CircularGauge from '@/components/CircularGauge';
import { BarChart, ResponsiveContainer, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, Cell } from 'recharts';
import { Bus, Activity, AlertTriangle, CheckCircle, BarChart as BarChartIcon } from 'lucide-react';

// Mock data for condition monitoring
const generateEquipmentHealthData = () => {
  return {
    overallHealthIndex: 82,
    statusDistribution: {
      green: 72,
      yellow: 18,
      red: 10
    },
    trendData: [
      { month: 'Jan', healthIndex: 85 },
      { month: 'Feb', healthIndex: 83 },
      { month: 'Mar', healthIndex: 86 },
      { month: 'Apr', healthIndex: 82 },
      { month: 'May', healthIndex: 84 },
      { month: 'Jun', healthIndex: 81 },
      { month: 'Jul', healthIndex: 83 },
      { month: 'Aug', healthIndex: 82 }
    ],
    categoryHealth: [
      { category: 'CJB', green: 75, yellow: 15, red: 10 },
      { category: 'BTS', green: 80, yellow: 15, red: 5 },
      { category: 'FMS', green: 60, yellow: 25, red: 15 },
      { category: 'Ticketing', green: 70, yellow: 20, red: 10 },
      { category: 'MADT', green: 85, yellow: 10, red: 5 }
    ],
    yearComparison: [
      { month: 'Jan', current: 85, previous: 80 },
      { month: 'Feb', current: 83, previous: 81 },
      { month: 'Mar', current: 86, previous: 82 },
      { month: 'Apr', current: 82, previous: 79 },
      { month: 'May', current: 84, previous: 83 },
      { month: 'Jun', current: 81, previous: 78 },
      { month: 'Jul', current: 83, previous: 80 },
      { month: 'Aug', current: 82, previous: 81 }
    ]
  };
};

// Mock data for predictive maintenance
const generatePredictiveMaintenanceData = () => {
  return {
    predictedFailures: {
      nextMonth: 8,
      nextQuarter: 15,
      nextYear: 32
    },
    remainingUsefulLife: {
      CJB: 620,
      BTS: 850,
      FMS: 320,
      Ticketing: 540,
      MADT: 780
    },
    costSavings: [
      { month: 'Jan', savings: 12500 },
      { month: 'Feb', savings: 15000 },
      { month: 'Mar', savings: 18500 },
      { month: 'Apr', savings: 16000 },
      { month: 'May', savings: 19000 },
      { month: 'Jun', savings: 17500 },
      { month: 'Jul', savings: 21000 },
      { month: 'Aug', savings: 22500 }
    ],
    modelAccuracy: 87
  };
};

const ConditionMonitoring = () => {
  const healthData = generateEquipmentHealthData();
  const maintenanceData = generatePredictiveMaintenanceData();

  return (
    <div className="flex h-screen bg-gradient-to-br from-ginny-dark to-ginny-blue">
      <DashboardSidebar />
      
      <div className="flex-1 overflow-auto p-6">
        <h1 className="text-2xl font-bold text-white mb-6">Condition Monitoring & Predictive Maintenance</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <DataCard 
            title="Overall Health Index" 
            value={`${healthData.overallHealthIndex}%`} 
            icon={<Activity size={24} />}
            change={{ value: 2.5, isPositive: true }}
          />
          <DataCard 
            title="Equipment in Red Status" 
            value={`${healthData.statusDistribution.red}%`} 
            icon={<AlertTriangle size={24} color="red" />}
            change={{ value: 1.5, isPositive: false }}
          />
          <DataCard 
            title="Predicted Failures (30 days)" 
            value={maintenanceData.predictedFailures.nextMonth} 
            icon={<Bus size={24} />}
            change={{ value: 3.2, isPositive: true }}
          />
          <DataCard 
            title="Model Accuracy" 
            value={`${maintenanceData.modelAccuracy}%`} 
            icon={<CheckCircle size={24} />}
            change={{ value: 1.7, isPositive: true }}
          />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card className="bg-ginny-dark/50 border-ginny-teal/30">
            <CardHeader>
              <CardTitle className="text-white">Equipment Health Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <CircularGauge 
                    value={healthData.statusDistribution.green} 
                    maxValue={100} 
                    label="Healthy" 
                    unit="%" 
                    size="medium" 
                  />
                  <p className="text-sm text-green-500 mt-2">Green Status</p>
                </div>
                <div className="text-center">
                  <CircularGauge 
                    value={healthData.statusDistribution.yellow} 
                    maxValue={100} 
                    label="Warning" 
                    unit="%" 
                    size="medium" 
                  />
                  <p className="text-sm text-yellow-500 mt-2">Yellow Status</p>
                </div>
                <div className="text-center">
                  <CircularGauge 
                    value={healthData.statusDistribution.red} 
                    maxValue={100} 
                    label="Critical" 
                    unit="%" 
                    size="medium" 
                  />
                  <p className="text-sm text-red-500 mt-2">Red Status</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-ginny-dark/50 border-ginny-teal/30">
            <CardHeader>
              <CardTitle className="text-white">Health Index Trend</CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={healthData.trendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.7)" />
                  <YAxis domain={[70, 90]} stroke="rgba(255,255,255,0.7)" />
                  <Tooltip contentStyle={{ backgroundColor: "#1A1F2C", borderColor: "#6E59A5", color: "#FFFFFF" }} />
                  <Line type="monotone" dataKey="healthIndex" stroke="#00c6ff" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card className="bg-ginny-dark/50 border-ginny-teal/30">
            <CardHeader>
              <CardTitle className="text-white">Category Health Distribution</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={healthData.categoryHealth} layout="vertical" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis type="number" domain={[0, 100]} stroke="rgba(255,255,255,0.7)" />
                  <YAxis dataKey="category" type="category" stroke="rgba(255,255,255,0.7)" />
                  <Tooltip contentStyle={{ backgroundColor: "#1A1F2C", borderColor: "#6E59A5", color: "#FFFFFF" }} />
                  <Legend />
                  <Bar dataKey="green" stackId="a" fill="#4ade80" name="Healthy" />
                  <Bar dataKey="yellow" stackId="a" fill="#facc15" name="Warning" />
                  <Bar dataKey="red" stackId="a" fill="#f87171" name="Critical" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          
          <Card className="bg-ginny-dark/50 border-ginny-teal/30">
            <CardHeader>
              <CardTitle className="text-white">Year-on-Year Comparison</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={healthData.yearComparison} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.7)" />
                  <YAxis domain={[75, 90]} stroke="rgba(255,255,255,0.7)" />
                  <Tooltip contentStyle={{ backgroundColor: "#1A1F2C", borderColor: "#6E59A5", color: "#FFFFFF" }} />
                  <Legend />
                  <Line type="monotone" dataKey="current" stroke="#00c6ff" strokeWidth={2} name="Current Year" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="previous" stroke="#7e69AB" strokeWidth={2} name="Previous Year" dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
        
        <h2 className="text-xl font-bold text-white mb-6 mt-8">Predictive Maintenance Insights</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card className="bg-ginny-dark/50 border-ginny-teal/30">
            <CardHeader>
              <CardTitle className="text-white">Predicted Failures Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <CircularGauge 
                    value={maintenanceData.predictedFailures.nextMonth} 
                    maxValue={50} 
                    label="Next Month" 
                    unit="units" 
                    size="medium" 
                  />
                </div>
                <div className="text-center">
                  <CircularGauge 
                    value={maintenanceData.predictedFailures.nextQuarter} 
                    maxValue={50} 
                    label="Next Quarter" 
                    unit="units" 
                    size="medium" 
                  />
                </div>
                <div className="text-center">
                  <CircularGauge 
                    value={maintenanceData.predictedFailures.nextYear} 
                    maxValue={50} 
                    label="Next Year" 
                    unit="units" 
                    size="medium" 
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-ginny-dark/50 border-ginny-teal/30">
            <CardHeader>
              <CardTitle className="text-white">Maintenance Cost Savings</CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={maintenanceData.costSavings} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.7)" />
                  <YAxis stroke="rgba(255,255,255,0.7)" />
                  <Tooltip contentStyle={{ backgroundColor: "#1A1F2C", borderColor: "#6E59A5", color: "#FFFFFF" }} formatter={(value) => [`$${value.toLocaleString()}`, "Cost Savings"]} />
                  <Bar dataKey="savings" fill="#00ff7f" name="Cost Savings ($)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
        
        <Card className="bg-ginny-dark/50 border-ginny-teal/30 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Remaining Useful Life by Component</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={Object.entries(maintenanceData.remainingUsefulLife).map(([key, value]) => ({ 
                  component: key.charAt(0).toUpperCase() + key.slice(1), 
                  days: value 
                }))} 
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="component" stroke="rgba(255,255,255,0.7)" />
                <YAxis stroke="rgba(255,255,255,0.7)" />
                <Tooltip contentStyle={{ backgroundColor: "#1A1F2C", borderColor: "#6E59A5", color: "#FFFFFF" }} formatter={(value) => [`${value} days`, "Remaining Life"]} />
                <Bar dataKey="days" fill="#7e69AB" name="Days of Remaining Useful Life">
                  {Object.entries(maintenanceData.remainingUsefulLife).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry[1] < 400 ? "#f87171" : entry[1] < 600 ? "#facc15" : "#4ade80"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ConditionMonitoring;