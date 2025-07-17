"use client"

export default function LocationPanel() {
  return (
    <div className="bg-[#0a1929]/80 border border-[#1e3a5f] rounded-md p-4 h-full">
      <h2 className="text-[#4a9eff] text-sm mb-4 font-mono">LOCATION_TRACKING</h2>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-xs text-gray-400">
            <span>NORTH:</span>
            <span>32</span>
          </div>
          <div className="h-2 bg-[#0a1929] rounded-full mt-1 overflow-hidden">
            <div className="h-full bg-[#4a9eff] rounded-full" style={{ width: "65%" }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs text-gray-400">
            <span>SOUTH:</span>
            <span>28</span>
          </div>
          <div className="h-2 bg-[#0a1929] rounded-full mt-1 overflow-hidden">
            <div className="h-full bg-[#4a9eff] rounded-full" style={{ width: "55%" }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs text-gray-400">
            <span>EAST:</span>
            <span>41</span>
          </div>
          <div className="h-2 bg-[#0a1929] rounded-full mt-1 overflow-hidden">
            <div className="h-full bg-[#4a9eff] rounded-full" style={{ width: "80%" }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs text-gray-400">
            <span>WEST:</span>
            <span>24</span>
          </div>
          <div className="h-2 bg-[#0a1929] rounded-full mt-1 overflow-hidden">
            <div className="h-full bg-[#4a9eff] rounded-full" style={{ width: "45%" }}></div>
          </div>
        </div>
      </div>
    </div>
  )
}
