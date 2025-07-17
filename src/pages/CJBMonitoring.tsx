import React, { useState, useEffect } from 'react';
import DashboardSidebar from '@/components/DashboardSidebar';
import DataCard from '@/components/DataCard';
import PlotlyChart from '@/components/PlotlyChart';
import { Cpu, Thermometer, Zap, Battery } from 'lucide-react';

interface CJBData {
  timestamp: string;
  cpuTemperature: number;
  cpuUsage: number;
  voltageVIGN: number;
  voltageVBAT: number;
  currentToCPU: number;
  currentToTransmitter: number;
}

const generateCJBData = (): CJBData[] => {
  const data: CJBData[] = [];
  const now = new Date();
  
  for (let i = 0; i < 100; i++) {
    const timestamp = new Date(now.getTime() - (99 - i) * 60000); // 1 minute intervals
    data.push({
      timestamp: timestamp.toISOString(),
      cpuTemperature: 35 + Math.sin(i * 0.1) * 10 + Math.random() * 5,
      cpuUsage: 20 + Math.sin(i * 0.05) * 15 + Math.random() * 10,
      voltageVIGN: 3.3 + Math.sin(i * 0.03) * 0.2 + Math.random() * 0.1,
      voltageVBAT: 12.0 + Math.sin(i * 0.04) * 0.5 + Math.random() * 0.2,
      currentToCPU: 0.8 + Math.sin(i * 0.06) * 0.3 + Math.random() * 0.1,
      currentToTransmitter: 1.2 + Math.sin(i * 0.08) * 0.4 + Math.random() * 0.2,
    });
  }
  
  return data;
};

const CJBMonitoring = () => {
  const [data, setData] = useState<CJBData[]>([]);

  useEffect(() => {
    setData(generateCJBData());
  }, []);

  const getCurrentValues = () => {
    const latest = data[data.length - 1];
    return latest || {
      cpuTemperature: 0,
      cpuUsage: 0,
      voltageVIGN: 0,
      voltageVBAT: 0,
      currentToCPU: 0,
      currentToTransmitter: 0,
    };
  };

  const current = getCurrentValues();

  // Calculate derived metrics
  const totalPowerConsumption = current.currentToCPU * current.voltageVIGN + 
                               current.currentToTransmitter * current.voltageVBAT;
  
  const powerEfficiency = current.cpuUsage > 0 ? 
    (current.currentToCPU / (current.cpuUsage / 100)) : 0;

  const createTimeSeriesData = (field: keyof CJBData, name: string, color: string) => {
    return [{
      x: data.map(d => d.timestamp),
      y: data.map(d => d[field]),
      type: 'scatter',
      mode: 'lines',
      name: name,
      line: { color: color, width: 2 }
    }];
  };

  const createDerivedChartData = () => {
    const powerData = data.map(d => ({
      timestamp: d.timestamp,
      totalPower: d.currentToCPU * d.voltageVIGN + d.currentToTransmitter * d.voltageVBAT,
      efficiency: d.cpuUsage > 0 ? (d.currentToCPU / (d.cpuUsage / 100)) : 0
    }));

    return {
      power: [{
        x: powerData.map(d => d.timestamp),
        y: powerData.map(d => d.totalPower),
        type: 'scatter',
        mode: 'lines',
        name: 'Total Power (W)',
        line: { color: '#ff9d5c', width: 2 }
      }],
      efficiency: [{
        x: powerData.map(d => d.timestamp),
        y: powerData.map(d => d.efficiency),
        type: 'scatter',
        mode: 'lines',
        name: 'Power Efficiency',
        line: { color: '#7e69AB', width: 2 }
      }]
    };
  };

  const derivedData = createDerivedChartData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-ginny-dark via-ginny-blue to-ginny-purple flex">
      <DashboardSidebar />
      
      <div className="flex-1 p-6 overflow-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2 glow-text">CJB Monitoring Dashboard</h1>
          <p className="text-gray-300">Real-time monitoring of CJB system parameters</p>
        </div>

        {/* Current Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          <DataCard
            title="CPU Temperature"
            value={`${current.cpuTemperature.toFixed(1)}°C`}
            icon={<Thermometer size={24} />}
            change={{ value: 2.3, isPositive: false }}
          />
          <DataCard
            title="CPU Usage"
            value={`${current.cpuUsage.toFixed(1)}%`}
            icon={<Cpu size={24} />}
            change={{ value: 5.1, isPositive: true }}
          />
          <DataCard
            title="Voltage VIGN"
            value={`${current.voltageVIGN.toFixed(2)}V`}
            icon={<Zap size={24} />}
            change={{ value: 0.8, isPositive: true }}
          />
          <DataCard
            title="Voltage VBAT"
            value={`${current.voltageVBAT.toFixed(2)}V`}
            icon={<Battery size={24} />}
            change={{ value: 1.2, isPositive: false }}
          />
          <DataCard
            title="Current to CPU"
            value={`${current.currentToCPU.toFixed(2)}A`}
            icon={<Zap size={24} />}
            change={{ value: 3.4, isPositive: true }}
          />
          <DataCard
            title="Current to Transmitter"
            value={`${current.currentToTransmitter.toFixed(2)}A`}
            icon={<Zap size={24} />}
            change={{ value: 2.1, isPositive: false }}
          />
        </div>

        {/* Derived Metrics Cards */}
        {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <DataCard
            title="Total Power Consumption"
            value={`${totalPowerConsumption.toFixed(2)}W`}
            icon={<Zap size={24} />}
            change={{ value: 4.2, isPositive: true }}
          />
          <DataCard
            title="Power Efficiency"
            value={`${powerEfficiency.toFixed(3)}`}
            icon={<Cpu size={24} />}
            change={{ value: 1.8, isPositive: false }}
          />
        </div> */}

        {/* Primary Parameter Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="glass-card p-6 mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">CPU Temperature over Time</h2>
          <PlotlyChart
            type="line"
            data={createTimeSeriesData('cpuTemperature', 'CPU Temperature (°C)', '#00c6ff')}
            layout={{
              title: 'CPU Temperature Over Time',
              yaxis: { title: 'Temperature (°C)' },
              xaxis: { title: 'Time' }
            }}
            className="h-80"
          />
        </div>
          <PlotlyChart
            type="line"
            data={createTimeSeriesData('cpuUsage', 'CPU Usage (%)', '#00ff7f')}
            layout={{
                title: { text: 'CPU Usage Over Time', font: { size: 20 }, x: 0.5 },
                yaxis: { title: 'Usage (%)' },
                xaxis: { title: 'Time' },
                margin: { t: 60 } // optional: gives the title space to show
            }}
            className="h-80"
            />

        </div>

        {/* Voltage Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <PlotlyChart
            type="line"
            data={createTimeSeriesData('voltageVIGN', 'Voltage VIGN (V)', '#ff9d5c')}
            layout={{
              title: 'Voltage VIGN Over Time',
              yaxis: { title: 'Voltage (V)' },
              xaxis: { title: 'Time' }
            }}
            className="h-80"
          />
          
          <PlotlyChart
            type="line"
            data={createTimeSeriesData('voltageVBAT', 'Voltage VBAT (V)', '#7e69AB')}
            layout={{
              title: 'Voltage VBAT Over Time',
              yaxis: { title: 'Voltage (V)' },
              xaxis: { title: 'Time' }
            }}
            className="h-80"
          />
        </div>

        {/* Current Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <PlotlyChart
            type="line"
            data={createTimeSeriesData('currentToCPU', 'Current to CPU (A)', '#ff4040')}
            layout={{
              title: 'Current to CPU Over Time',
              yaxis: { title: 'Current (A)' },
              xaxis: { title: 'Time' }
            }}
            className="h-80"
          />
          
          <PlotlyChart
            type="line"
            data={createTimeSeriesData('currentToTransmitter', 'Current to Transmitter (A)', '#00c6ff')}
            layout={{
              title: 'Current to Transmitter Over Time',
              yaxis: { title: 'Current (A)' },
              xaxis: { title: 'Time' }
            }}
            className="h-80"
          />
        </div>

        {/* Derived Metrics Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PlotlyChart
            type="line"
            data={derivedData.power}
            layout={{
              title: 'Total Power Consumption Over Time',
              yaxis: { title: 'Power (W)' },
              xaxis: { title: 'Time' }
            }}
            className="h-80"
          />
          
          <PlotlyChart
            type="line"
            data={derivedData.efficiency}
            layout={{
              title: 'Power Efficiency Over Time',
              yaxis: { title: 'Efficiency Ratio' },
              xaxis: { title: 'Time' }
            }}
            className="h-80"
          />
        </div>
      </div>
    </div>
  );
};

export default CJBMonitoring;