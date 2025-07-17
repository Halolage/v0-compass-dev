import React, { useState, useEffect } from 'react';
import DashboardSidebar from '@/components/DashboardSidebar';
import DataCard from '@/components/DataCard';
import { Cpu, Thermometer, Zap, Battery, Icon,FolderCode, ChartColumn, Brush } from 'lucide-react';


interface CJBData {
  timestamp: string;
  cpuTemperature: number;
  cpuUsage: number;
  voltageVIGN: number;
  voltageVBAT: number;
  currentToCPU: number;
  currentToTransmitter: number;
}

// This function is still needed to provide data for the summary cards
const generateCJBData = (): CJBData[] => {
  const data: CJBData[] = [];
  const now = new Date();
  
  for (let i = 0; i < 100; i++) {
    const timestamp = new Date(now.getTime() - (99 - i) * 60000);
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

const CJBMonitoringDashboard = () => {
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-ginny-dark via-ginny-blue to-ginny-purple flex">
      <DashboardSidebar />
      
      <div className="flex-1 p-6 overflow-auto">
        {/* Header */}
        <div className="mb-6">
             
          <h1 className="text-2xl font-bold text-white mb-4 glow-text">
            Pilot Run CJB Logs for YuTong
          </h1>
          <div className="grid grid-cols-[7fr_1fr] gap-4">
            <div>
            <p className="text-gray-300 text-sm mb-1">From: 25-Nov-2024 to 08-Dec-2024</p>
            <p className="text-gray-300 text-sm mb-4">
            For 4 Buses: SG3091E, SG3092C, SG3099J & SG3090H<br/><br/>
            <p className="text-gray-300 text-sm mb-4">The dataset analysed contains ~25 mil records, covering ~53 unique message types across 4 buses.</p>
            5 key messages and their values are illustrated in this dashboard. 
            <br/>
            </p>
            </div> 
            <div className="glass-card border-4 h-30 p-3 overflow-hidden rounded-lg">
            
            <p className="text-gray-300 text-sm mb-1"><ChartColumn  color='#80ff00' style={{display: 'inline'}}/> Analysed by: Dawn Ang</p>
            <p className="text-gray-300 text-sm mb-1"><FolderCode  color='#80ff00' style={{display: 'inline'}}/> Developed by: Bryan Hor</p>
            <p className="text-gray-300 text-sm mb-1"><Brush color='#80ff00' style={{display: 'inline'}} /> Designed by: Ong Geok Ling</p> 
            </div>   
          </div>
          {/* Parameter Summary Cards */}
          <div className="mb-6">
            <h3 className="text-ginny-teal text-sm mb-3">Average value for respective parameters:</h3>
            <div className="grid grid-cols-5 gap-4">
              <DataCard
                title="CPU Usage"
                icon={<Cpu size={24} />}
                value={`14.73%`}
                className="text-center"
              />
              <DataCard
                title=" CPU Temperature"
                icon={<Thermometer size={24} />}
                value={`57.24°C`}
                className="text-center"
              />
              <DataCard
                title="Voltage"
                icon={<Battery size={24} />}
                value={`26.45V`}
                className="text-center"
              />
              <DataCard
                title="Current to ETA"
                icon={<Zap size={24} />}
                value={`0.03 A`}
                className="text-center"
              />
              <DataCard
                title="Current to Transmitter"
                icon={<Zap size={24} />}
                value={`0.21 A`}
                className="text-center"
              />
            </div>
          </div>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* CPU Image */}
          <div className="glass-card overflow-hidden rounded-lg">
            <div className="bg-ginny-teal/20 p-4">
              <h3 className="text-white text-sm mb-2 flex items-center">
                <span className="w-3 h-3 bg-ginny-teal rounded mr-2"></span>
                CPU USAGE OVER TIME
              </h3>
              <p className="text-gray-400 text-xs">
                Buses run at a low CPU load (~5–25%) most of the time but show spikes of 100% utilization when the CJB compresses the log files once a day.
              </p>
            </div>
            <div className="p-4">
              <img 
                src="/Images/1. CPU Usage Over Time_2.png" 
                alt="CPU Usage Chart" 
                className="w-full h-50 object-cover rounded-md"
              />
            </div>
          </div>

          {/* Temperature Image */}
          <div className="glass-card overflow-hidden rounded-lg">
            <div className="bg-ginny-green/20 p-4">
              <h3 className="text-white text-sm mb-2 flex items-center">
                <span className="w-3 h-3 bg-ginny-green rounded mr-2"></span>
                CPU TEMPERATURE OVER TIME
              </h3>
              <p className="text-gray-400 text-xs">
                Ranges mostly between 40 °C and 60 °C with intermittent spikes up to ~70 °C.
              </p>
            </div>
            <div className="p-4">
              <img 
                src="/Images/2. CPU Temperature Over Time_2.png" 
                alt="Temperature Chart" 
                className="w-full h-50 object-cover rounded-md"
              />
            </div>
          </div>

          {/* Voltage Image */}
          <div className="glass-card overflow-hidden rounded-lg">
            <div className="bg-ginny-orange/20 p-4">
              <h3 className="text-white text-sm mb-2 flex items-center">
                <span className="w-3 h-3 bg-ginny-orange rounded mr-2"></span>
                BATTERY VOLTAGE
              </h3>
              <p className="text-gray-400 text-xs">
                The 4 buses maintained a steady battery voltage (~25-28 V) with some isolated drops to 0V.
              </p>
            </div>
            <div className="p-4">
            <div className="p-5"></div>
              <div className="flex justify-center items-center h-48">
                <img 
                  src="/Images/5. Battery Voltage_2.png" 
                  alt="Voltage Graph" 
                  className="h-60 w-full object-contain rounded-full"
                />    
              </div>
            </div>
          </div>

          {/* Current to ETA Image */}
          <div className="glass-card overflow-hidden rounded-lg">
            <div className="bg-ginny-teal/20 p-4">
              <h3 className="text-white text-sm mb-2 flex items-center">
                <span className="w-3 h-3 bg-ginny-teal rounded mr-2"></span>
                CURRENT TO ETA
              </h3>
              <p className="text-gray-400 text-xs">
                The ETA device draws a low current most of the time, with anomalies of –12A on certain buses.
              </p>
            </div>
            <div className="p-4">
              <img 
                src="/Images/3. Current ETA Over Time_2.png" 
                alt="Current to ETA Chart" 
                className="w-full h-55 object-cover rounded-md"
              />
            </div>
          </div>

          {/* Current to Transmitter Image */}
          <div className="glass-card h-96 overflow-hidden rounded-lg">
            <div className="bg-ginny-teal/20 p-4">
              <h3 className="text-white text-sm mb-2 flex items-center">
                <span className="w-3 h-3 bg-ginny-teal rounded mr-2"></span>
                CURRENT TO TRANSMITTER
              </h3>
              <p className="text-gray-400 text-xs">
                Transmitter draws a low current most of the time but shows sporadic deep negative spikes—down to about -12A, indicating potential glitches.
              </p>
            </div>
            <div className="p-4">
              <img 
                src="/Images/4. Current Transmitter Over Time_2.png" 
                alt="Current to Transmitter Chart" 
                className="w-full h-55 object-cover rounded-md"
              />
            </div>
          </div>

          {/* Correlation Matrix Image */}
          <div className="glass-card overflow-hidden rounded-lg">
            <div className="bg-ginny-purple/20 p-4">
              <h3 className="text-white text-sm mb-2 flex items-center">
                <span className="w-3 h-3 bg-ginny-purple rounded mr-2"></span>
                CORRELATION AMONG PARAMETERS
              </h3>
              <p className="text-gray-400 text-xs">
                The heatmap shows that currents to ETA, LAN-SW & MADT have a relatively strong correlation with battery and ignition voltages.
              </p>
            </div>
            <div className="p-4">
              <img 
                src="/Images/6. Correlation Matrix_2.png" 
                alt="Correlation Heatmap" 
                className="w-full h-100 object-cover rounded-md"
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CJBMonitoringDashboard;