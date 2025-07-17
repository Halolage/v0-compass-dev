"use client"

import { CircleIcon } from "lucide-react"

export default function FleetStatusPanel() {
  return (
    <div className="bg-[#0a1929]/80 border border-[#1e3a5f] rounded-md p-4 h-full">
      <h2 className="text-[#4a9eff] text-sm mb-4 font-mono">FLEET_STATUS</h2>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#0a1929] flex items-center justify-center border border-[#1e3a5f]">
            <CircleIcon className="w-2 h-2 text-green-500" />
          </div>
          <div>
            <div className="text-gray-400 text-xs">ACTIVE</div>
            <div className="text-white text-2xl font-mono">78%</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#0a1929] flex items-center justify-center border border-[#1e3a5f]">
            <CircleIcon className="w-2 h-2 text-yellow-500" />
          </div>
          <div>
            <div className="text-gray-400 text-xs">MAINTENANCE</div>
            <div className="text-white text-2xl font-mono">15%</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#0a1929] flex items-center justify-center border border-[#1e3a5f]">
            <CircleIcon className="w-2 h-2 text-red-500" />
          </div>
          <div>
            <div className="text-gray-400 text-xs">INACTIVE</div>
            <div className="text-white text-2xl font-mono">7%</div>
          </div>
        </div>
      </div>
    </div>
  )
}
