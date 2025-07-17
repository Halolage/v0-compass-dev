"use client"

export default function DataStreamPanel() {
  return (
    <div className="bg-[#0a1929]/80 border border-[#1e3a5f] rounded-md p-4 h-full">
      <h2 className="text-[#4a9eff] text-sm mb-4 font-mono">DATA_STREAM</h2>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <div className="text-xs text-gray-400">AVG_SPEED</div>
          <div className="text-[#50c878] font-mono">42</div>
        </div>
        <div>
          <div className="text-xs text-gray-400">FUEL_EFF</div>
          <div className="text-[#50c878] font-mono">87</div>
        </div>
        <div>
          <div className="text-xs text-gray-400">PASS_CAP</div>
          <div className="text-[#50c878] font-mono">76</div>
        </div>
        <div>
          <div className="text-xs text-gray-400">MAINT_IDX</div>
          <div className="text-[#50c878] font-mono">92</div>
        </div>
        <div>
          <div className="text-xs text-gray-400">ON_TIME</div>
          <div className="text-[#50c878] font-mono">83</div>
        </div>
        <div>
          <div className="text-xs text-gray-400">SAFETY</div>
          <div className="text-[#50c878] font-mono">98</div>
        </div>
      </div>
    </div>
  )
}
