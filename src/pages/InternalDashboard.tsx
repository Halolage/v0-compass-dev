"use client";

import React, { useState } from 'react';
import DashboardSidebar from '@/components/DashboardSidebar';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import HealthStatusCard from '@/components/dashboard/HealthStatusCard';
import HeadwayDeviationPanel from '@/components/dashboard/HeadwayDeviationPanel';
import ETAPanel from '@/components/dashboard/ETAPanel';
import SafetyPanel from '@/components/dashboard/SafetyPanel';
import { BatteryCharging, Cpu, Thermometer, Zap, BusFront, AlertTriangle, CircleCheck } from 'lucide-react';

const InternalDashboard = () => {
  // Mock data for health status cards
  const ebusHealth1 = {
    stateOfHealth: 0,
    stateOfCharge: 2,
    status: 'Fault',
  };

  const cjbHealth1 = {
    cpu: 0,
    current: 4,
    temp: 0,
    status: 'Fault',
  };

  const ebusHealth2 = {
    stateOfHealth: 0,
    stateOfCharge: 1,
    status: 'Alert',
  };

  const cjbHealth2 = {
    cpu: 0,
    current: 4,
    temp: 0,
    status: 'Alert',
  };

  return (
    <div className="min-h-screen bg-ginny-dark text-white flex">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />
        <main className="flex-1 p-4 overflow-auto"> {/* Reduced padding from p-6 to p-4 */}
          <div className="grid grid-cols-12 gap-4"> {/* Reduced gap from gap-6 to gap-4 */}
            {/* Left Column */}
            <div className="col-span-12 lg:col-span-3 space-y-4"> {/* Reduced space-y from space-y-6 to space-y-4 */}
              {/* E-BUS 1 */}
              <div className="glass-card p-3"> {/* Reduced padding from p-4 to p-3 */}
                <h2 className="text-lg font-semibold text-ginny-teal mb-4 flex items-center">
                  <span className="w-3 h-3 bg-ginny-teal rounded-full mr-2"></span>
                  E-BUS
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <HealthStatusCard
                    title="STATE OF HEALTH"
                    value={ebusHealth1.stateOfHealth}
                    status={ebusHealth1.status}
                    icon={<CircleCheck size={20} className="text-ginny-green" />}
                  />
                  <HealthStatusCard
                    title="STATE OF CHARGE"
                    value={ebusHealth1.stateOfCharge}
                    status={ebusHealth1.status}
                    icon={<BatteryCharging size={20} className="text-ginny-orange" />}
                  />
                </div>
              </div>

              {/* CJB HEALTH 1 */}
              <div className="glass-card p-3"> {/* Reduced padding from p-4 to p-3 */}
                <h2 className="text-lg font-semibold text-ginny-teal mb-4 flex items-center">
                  <span className="w-3 h-3 bg-ginny-teal rounded-full mr-2"></span>
                  CJB HEALTH
                </h2>
                <div className="grid grid-cols-3 gap-4">
                  <HealthStatusCard
                    title="CPU"
                    value={cjbHealth1.cpu}
                    status={cjbHealth1.status}
                    icon={<Cpu size={20} className="text-ginny-green" />}
                  />
                  <HealthStatusCard
                    title="CURRENT"
                    value={cjbHealth1.current}
                    status={cjbHealth1.status}
                    icon={<Zap size={20} className="text-ginny-red" />}
                  />
                  <HealthStatusCard
                    title="TEMP"
                    value={cjbHealth1.temp}
                    status={cjbHealth1.status}
                    icon={<Thermometer size={20} className="text-ginny-green" />}
                  />
                </div>
              </div>

              {/* E-BUS 2 */}
              <div className="glass-card p-3"> {/* Reduced padding from p-4 to p-3 */}
                <h2 className="text-lg font-semibold text-ginny-purple mb-4 flex items-center">
                  <span className="w-3 h-3 bg-ginny-purple rounded-full mr-2"></span>
                  E-BUS
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <HealthStatusCard
                    title="STATE OF HEALTH"
                    value={ebusHealth2.stateOfHealth}
                    status={ebusHealth2.status}
                    icon={<CircleCheck size={20} className="text-ginny-green" />}
                  />
                  <HealthStatusCard
                    title="STATE OF CHARGE"
                    value={ebusHealth2.stateOfCharge}
                    status={ebusHealth2.status}
                    icon={<BatteryCharging size={20} className="text-ginny-orange" />}
                  />
                </div>
              </div>

              {/* CJB HEALTH 2 */}
              <div className="glass-card p-3"> {/* Reduced padding from p-4 to p-3 */}
                <h2 className="text-lg font-semibold text-ginny-purple mb-4 flex items-center">
                  <span className="w-3 h-3 bg-ginny-purple rounded-full mr-2"></span>
                  CJB HEALTH
                </h2>
                <div className="grid grid-cols-3 gap-4">
                  <HealthStatusCard
                    title="CPU"
                    value={cjbHealth2.cpu}
                    status={cjbHealth2.status}
                    icon={<Cpu size={20} className="text-ginny-green" />}
                  />
                  <HealthStatusCard
                    title="CURRENT"
                    value={cjbHealth2.current}
                    status={cjbHealth2.status}
                    icon={<Zap size={20} className="text-ginny-red" />}
                  />
                  <HealthStatusCard
                    title="TEMP"
                    value={cjbHealth2.temp}
                    status={cjbHealth2.status}
                    icon={<Thermometer size={20} className="text-ginny-green" />}
                  />
                </div>
              </div>
            </div>

            {/* Center Column (Map) */}
            <div className="col-span-12 lg:col-span-6">
              <HeadwayDeviationPanel />
            </div>

            {/* Right Column */}
            <div className="col-span-12 lg:col-span-3 space-y-4"> {/* Reduced space-y from space-y-6 to space-y-4 */}
              <ETAPanel />
              <SafetyPanel />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default InternalDashboard;