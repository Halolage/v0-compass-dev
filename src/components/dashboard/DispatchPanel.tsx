"use client"

export default function DispatchPanel() {
  return (
    <div className="bg-[#0a1929]/80 border border-[#1e3a5f] rounded-md p-4 h-full">
      <h2 className="text-[#4a9eff] text-sm mb-4 font-mono">DISPATCH_COMS</h2>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="text-xs text-gray-400">D1</div>
          <div className="text-[#50c878] font-mono">[42]</div>
        </div>
        <div>
          <div className="text-xs text-gray-400">D2</div>
          <div className="text-[#50c878] font-mono">[65]</div>
        </div>
        <div>
          <div className="text-xs text-gray-400">D3</div>
          <div className="text-[#50c878] font-mono">[38]</div>
        </div>
        <div>
          <div className="text-xs text-gray-400">D4</div>
          <div className="text-[#50c878] font-mono">[91]</div>
        </div>
        <div>
          <div className="text-xs text-gray-400">D5</div>
          <div className="text-[#50c878] font-mono">[27]</div>
        </div>
        <div>
          <div className="text-xs text-gray-400">D6</div>
          <div className="text-[#50c878] font-mono">[53]</div>
        </div>
      </div>
    </div>
  )
}
