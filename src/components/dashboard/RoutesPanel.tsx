"use client"

export default function RoutesPanel() {
  return (
    <div className="bg-[#0a1929]/80 border border-[#1e3a5f] rounded-md p-4 h-full">
      <h2 className="text-[#4a9eff] text-sm mb-4 font-mono">ROUTES</h2>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#0a1929] flex items-center justify-center border border-[#1e3a5f] text-[#ff9f45]">
            A
          </div>
          <div>
            <div className="text-gray-400 text-xs">DOWNTOWN</div>
            <div className="text-white text-2xl font-mono">42</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#0a1929] flex items-center justify-center border border-[#1e3a5f] text-[#4a9eff]">
            B
          </div>
          <div>
            <div className="text-gray-400 text-xs">AIRPORT</div>
            <div className="text-white text-2xl font-mono">28</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#0a1929] flex items-center justify-center border border-[#1e3a5f] text-[#50c878]">
            C
          </div>
          <div>
            <div className="text-gray-400 text-xs">SUBURBAN</div>
            <div className="text-white text-2xl font-mono">35</div>
          </div>
        </div>
      </div>
    </div>
  )
}
