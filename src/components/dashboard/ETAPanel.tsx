"use client";

import React from 'react';

const etaData = [
  { operator: 'TTS', service: '78', plate: 'SBS6347L' },
  { operator: 'SBST', service: '196e', plate: 'SBS6714K' },
  { operator: 'SBST', service: '273', plate: 'SG6353E' },
  { operator: 'SBST', service: '272', plate: 'SBS8498X' },
  { operator: 'SBST', service: '30e', plate: 'SG1212L' },
  { operator: 'SMRT', service: '255', plate: 'SMB57Y' },
  { operator: 'TTS', service: '183', plate: 'SBS3390E' },
  { operator: 'SMRT', service: '912', plate: 'SG5499A' },
  { operator: 'SBST', service: '10e', plate: 'SBS6620Y' },
  { operator: 'SMRT', service: '194', plate: 'SG5580Y' },
];

const ETAPanel = () => {
  return (
    <div className="glass-card p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-ginny-orange flex items-center">
          <span className="w-3 h-3 bg-ginny-orange rounded-full mr-2"></span>
          ETA
        </h2>
        <span className="text-gray-400 text-xs">Last Update: 29 June 2025, 8:45AM</span>
      </div>
      <h3 className="text-white text-sm mb-3">Top 10 Buses With Inaccurate ETA</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-ginny-teal/30">
              <th className="py-1 text-gray-400">Operator</th> {/* Changed py-2 to py-1 */}
              <th className="py-1 text-gray-400">Service</th> {/* Changed py-2 to py-1 */}
              <th className="py-1 text-gray-400">Plate</th> {/* Changed py-2 to py-1 */}
            </tr>
          </thead>
          <tbody>
            {etaData.map((row, index) => (
              <tr key={index} className="border-b border-ginny-teal/10 last:border-b-0">
                <td className="py-1 text-white">{row.operator}</td> {/* Changed py-2 to py-1 */}
                <td className="py-1 text-white">{row.service}</td> {/* Changed py-2 to py-1 */}
                <td className="py-1 text-white">{row.plate}</td> {/* Changed py-2 to py-1 */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ETAPanel;