"use client"

import { useEffect, useRef } from "react"

interface SpeedometerChartProps {
  value: number
  maxValue?: number
}

export default function SpeedometerChart({ value, maxValue = 1000 }: SpeedometerChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions with device pixel ratio for sharp rendering
    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const radius = Math.min(centerX, centerY) * 0.85

    // Clear canvas
    ctx.clearRect(0, 0, rect.width, rect.height)

    // Draw outer ring
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
    ctx.strokeStyle = "rgba(59, 130, 246, 0.2)"
    ctx.lineWidth = 2
    ctx.stroke()

    // Draw middle ring
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius * 0.9, 0, Math.PI * 2)
    ctx.strokeStyle = "rgba(59, 130, 246, 0.3)"
    ctx.lineWidth = 1
    ctx.stroke()

    // Draw inner ring
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius * 0.8, 0, Math.PI * 2)
    ctx.strokeStyle = "rgba(59, 130, 246, 0.4)"
    ctx.lineWidth = 1
    ctx.stroke()

    // Draw progress arc
    const startAngle = Math.PI * 0.8
    const endAngle = Math.PI * 2.2
    const progressAngle = startAngle + (endAngle - startAngle) * (value / maxValue)

    // Background arc
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius * 0.85, startAngle, endAngle)
    ctx.strokeStyle = "rgba(59, 130, 246, 0.1)"
    ctx.lineWidth = 10
    ctx.stroke()

    // Progress arc
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius * 0.85, startAngle, progressAngle)
    ctx.strokeStyle = "rgba(59, 130, 246, 0.8)"
    ctx.lineWidth = 10
    ctx.stroke()

    // Draw tick marks
    const tickCount = 10
    for (let i = 0; i <= tickCount; i++) {
      const angle = startAngle + (endAngle - startAngle) * (i / tickCount)
      const innerRadius = i % 5 === 0 ? radius * 0.7 : radius * 0.75
      const outerRadius = radius * 0.95

      const x1 = centerX + Math.cos(angle) * innerRadius
      const y1 = centerY + Math.sin(angle) * innerRadius
      const x2 = centerX + Math.cos(angle) * outerRadius
      const y2 = centerY + Math.sin(angle) * outerRadius

      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.strokeStyle = i % 5 === 0 ? "rgba(59, 130, 246, 0.8)" : "rgba(59, 130, 246, 0.4)"
      ctx.lineWidth = i % 5 === 0 ? 2 : 1
      ctx.stroke()
    }

    // Draw dots around the circumference
    const dotCount = 60
    for (let i = 0; i < dotCount; i++) {
      const angle = (Math.PI * 2 * i) / dotCount
      const dotRadius = i % 5 === 0 ? 2 : 1
      const dotDistance = radius * 1.05

      const x = centerX + Math.cos(angle) * dotDistance
      const y = centerY + Math.sin(angle) * dotDistance

      ctx.beginPath()
      ctx.arc(x, y, dotRadius, 0, Math.PI * 2)
      ctx.fillStyle = i % 5 === 0 ? "rgba(59, 130, 246, 0.8)" : "rgba(59, 130, 246, 0.4)"
      ctx.fill()
    }
  }, [value, maxValue])

  return <canvas ref={canvasRef} className="w-full h-full" />
}
