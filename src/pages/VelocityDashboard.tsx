"use client"

import { useState, useEffect } from "react"
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Database, Navigation, Zap, BarChart3 } from "lucide-react"
import SpeedometerChart from "@/components/charts/SpeedometerChart"
import FleetStatusPanel from "@/components/dashboard/FleetStatusPanel"
import RoutesPanel from "@/components/dashboard/RoutesPanel"
import DispatchPanel from "@/components/dashboard/DispatchPanel"
import LocationPanel from "@/components/dashboard/LocationPanel"
import DataStreamPanel from "@/components/dashboard/DataStreamPanel"
import { Button } from "@/components/ui/button"

export default function VelocityDashboard() {
  const [activeBuses, setActiveBuses] = useState(125)
  const [isLoaded, setIsLoaded] = useState(false)
  const [efficiency, setEfficiency] = useState(92)
  let navigate = useNavigate();
  useEffect(() => {
    // Simulated loading effect
    setTimeout(() => {
      setIsLoaded(true)
    }, 500)

    // Simulate bus count variations
    const interval = setInterval(() => {
      setActiveBuses((prev) => {
        const change = Math.random() > 0.5 ? Math.floor(Math.random() * 5) : -Math.floor(Math.random() * 5)
        return Math.max(100, Math.min(150, prev + change))
      })

      setEfficiency((prev) => {
        const change = Math.random() > 0.5 ? Math.floor(Math.random() * 2) : -Math.floor(Math.random() * 2)
        return Math.max(85, Math.min(98, prev + change))
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const fadeInClass = (delay: number) =>
    `transition-all duration-1000 delay-${delay * 100} ${isLoaded ? "opacity-100" : "opacity-0 translate-y-4"}`

  return (
    <div className="min-h-screen bg-[#051525] text-white overflow-hidden">
      {/* Top navigation bar */}
      <header className="w-full h-14 border-b border-[#1e3a5f] px-6 flex items-center justify-between bg-[#051525]/80 backdrop-blur-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center text-[#4a9eff] hover:text-white transition-colors">
            <ChevronLeft size={16} className="mr-1" />
            <span  onClick={() => navigate('/')} className="text-sm font-mono">Back</span>
          </div>
          <h1 className="text-xl font-mono font-bold tracking-wider">
            <span className="text-gray-400">//</span> BUS_DASHBOARD
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-sm text-gray-400">USER_LOGGED_IN</div>
            <div className="text-green-500 font-medium">[LIVE]</div>
          </div>
        </div>
      </header>

      <main className="p-6 grid grid-cols-12 gap-6 max-w-screen-2xl mx-auto">
        {/* Left panels */}
        <div className="col-span-12 md:col-span-3 space-y-6">
          <div className={fadeInClass(1)}>
            <FleetStatusPanel />
          </div>
          <div className={fadeInClass(2)}>
            <RoutesPanel />
          </div>
        </div>

        {/* Center speedometer */}
        <div className={`col-span-12 md:col-span-6 flex flex-col items-center justify-center ${fadeInClass(0)}`}>
          <div className="relative w-full aspect-square max-w-xl">
            <SpeedometerChart value={activeBuses} maxValue={200} />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="text-5xl md:text-6xl font-bold text-white font-mono">{activeBuses}/200</div>
              <div className="text-xl text-gray-400 font-mono">buses</div>
            </div>
            <div className="absolute top-1/4 right-1/4 bg-[#0a1929]/80 border border-[#1e3a5f] rounded-full p-3 flex items-center justify-center">
              <div className="text-red-500 font-mono text-xl">{efficiency}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full mt-4">
            <Button
              variant="outline"
              className="border-[#1e3a5f] bg-[#0a1929]/30 text-[#4a9eff] hover:bg-[#1e3a5f]/20 flex gap-2 h-14"
            >
              <Database size={16} />
              FLEET_DATA
            </Button>
            <Button
              variant="outline"
              className="border-[#1e3a5f] bg-[#0a1929]/30 text-[#4a9eff] hover:bg-[#1e3a5f]/20 flex gap-2 h-14"
            >
              <BarChart3 size={16} />
              ANALYTICS
            </Button>
            <Button
              variant="outline"
              className="border-[#1e3a5f] bg-[#0a1929]/30 text-[#4a9eff] hover:bg-[#1e3a5f]/20 flex gap-2 h-14"
            >
              <Navigation size={16} />
              ROUTE_MAP
            </Button>
            <Button
              variant="outline"
              className="border-[#1e3a5f] bg-[#0a1929]/30 text-[#4a9eff] hover:bg-[#1e3a5f]/20 flex gap-2 h-14"
            >
              <Zap size={16} />
              OPTIMIZE
            </Button>
          </div>
        </div>

        {/* Right panels */}
        <div className="col-span-12 md:col-span-3 space-y-6">
          <div className={fadeInClass(1)}>
            <DispatchPanel />
          </div>
          <div className={fadeInClass(2)}>
            <LocationPanel />
          </div>
          <div className={fadeInClass(3)}>
            <DataStreamPanel />
          </div>
        </div>
      </main>
    </div>
  )
}
