"use client"

import { useEffect, useRef } from "react"
import type { GraphNode, GraphLink } from "@/types"

interface ForceGraphVisualizationProps {
  nodes: GraphNode[]
  links: GraphLink[]
}

export function ForceGraphVisualization({ nodes, links }: ForceGraphVisualizationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current || nodes.length === 0) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width
    canvas.height = rect.height

    // Simple force-directed layout simulation
    const nodePositions = nodes.map((_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: 0,
      vy: 0,
    }))

    const animate = () => {
      ctx.fillStyle = "#000"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw links
      ctx.strokeStyle = "#334155"
      ctx.lineWidth = 1
      links.forEach((link) => {
        const sourceIdx = nodes.findIndex((n) => n.id === link.source)
        const targetIdx = nodes.findIndex((n) => n.id === link.target)
        if (sourceIdx === -1 || targetIdx === -1) return

        const source = nodePositions[sourceIdx]
        const target = nodePositions[targetIdx]

        ctx.beginPath()
        ctx.moveTo(source.x, source.y)
        ctx.lineTo(target.x, target.y)
        ctx.stroke()
      })

      // Draw nodes
      nodePositions.forEach((pos, i) => {
        const node = nodes[i]
        const radius = 6 + node.riskScore / 20

        // Node color based on type
        let color = "#64748b"
        if (node.type === "TARGET") color = "#ef4444"
        else if (node.type === "EXCHANGE") color = "#3b82f6"
        else if (node.type === "MIXER") color = "#f59e0b"
        else if (node.type === "VICTIM") color = "#10b981"

        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2)
        ctx.fill()

        // Simple physics
        pos.vx *= 0.95
        pos.vy *= 0.95
        pos.x += pos.vx
        pos.y += pos.vy

        // Keep in bounds
        if (pos.x < 10) {
          pos.x = 10
          pos.vx *= -0.5
        }
        if (pos.x > canvas.width - 10) {
          pos.x = canvas.width - 10
          pos.vx *= -0.5
        }
        if (pos.y < 10) {
          pos.y = 10
          pos.vy *= -0.5
        }
        if (pos.y > canvas.height - 10) {
          pos.y = canvas.height - 10
          pos.vy *= -0.5
        }
      })

      requestAnimationFrame(animate)
    }

    animate()
  }, [nodes, links])

  return <canvas ref={canvasRef} className="w-full h-full" style={{ display: "block" }} />
}
