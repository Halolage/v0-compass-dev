"use client";

import React from 'react';

const accidentData = [
  { operator: 'SBST', atFault: 1083, notAtFault: 1526 },
  { operator: 'SMRT', atFault: 397, notAtFault: 486 },
  { operator: 'TTS', atFault: 291, notAtFault: 331 },
  { operator: 'GAS', atFault: 150, notAtFault: 199 },
];

const passengerFallData = [
  { month: 'January', elderly: 62, total: 167 },
  { month: 'February', elderly: 63, total: 138 },
  { month: 'March', elderly: 77, total: 179 },
];

const SafetyPanel = () => {
  return (
    <div className="glass-card p-3"> {/* Reduced p-4 to p-3 */}
      <div className="flex justify-between items-center mb-3"> {/* Reduced mb-4 to mb-3 */}
        <h2 className="text-lg font-semibold text-ginny-orange flex items-center">
          <span className="w-3 h-3 bg-ginny-orange rounded-full mr-2"></span>
          SAFETY
        </h2>
        <span className="text-gray-400 text-xs">Last Update: 1 June 2025, 10:23AM</span>
      </div>

      <h3 className="text-white text-sm mb-2">Bus Accidents by Operators</h3> {/* Reduced mb-3 to mb-2 */}
      <div className="overflow-x-auto mb-4"> {/* Reduced mb-6 to mb-4 */}
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-ginny-teal/30">
              <th className="py-1 text-gray-400">Operator</th>
              <th className="py-1 text-gray-400">At Fault</th>
              <th className="py-1 text-gray-400">Not At Fault</th>
            </tr>
          </thead>
          <tbody>
            {accidentData.map((row, index) => (
              <tr key={index} className="border-b border-ginny-teal/10 last:border-b-0">
                <td className="py-1 text-white">{row.operator}</td>
                <td className="py-1 text-white">{row.atFault.toLocaleString()}</td>
                <td className="py-1 text-white">{row.notAtFault.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="text-white text-sm mb-2">Passenger Fall Analysis</h3> {/* Reduced mb-3 to mb-2 */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-ginny-teal/30">
              <th className="py-1 text-gray-400">Month</th>
              <th className="py-1 text-gray-400">Elderly</th>
              <th className="py-1 text-gray-400">Total</th>
            </tr>
          </thead>
          <tbody>
            {passengerFallData.map((row, index) => (
              <tr key={index} className="border-b border-ginny-teal/10 last:border-b-0">
                <td className="py-1 text-white">{row.month}</td>
                <td className="py-1 text-white">{row.elderly.toLocaleString()}</td>
                <td className="py-1 text-white">{row.total.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SafetyPanel;