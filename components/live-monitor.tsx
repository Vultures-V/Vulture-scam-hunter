"use client"

import type { ScamAlert } from "@/types"
import { AlertTriangle } from "lucide-react"

interface LiveMonitorProps {
  alerts: ScamAlert[]
}

export function LiveMonitor({ alerts }: LiveMonitorProps) {
  const latestAlert = alerts[alerts.length - 1]

  if (!latestAlert) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-primary/10 border-b border-primary/30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-3 text-sm">
        <AlertTriangle className="w-4 h-4 text-primary animate-pulse" />
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-primary font-semibold">LIVE ALERT:</span>
          <span className="text-slate-300 truncate font-mono text-xs">
            {latestAlert.source.substring(0, 8)}...{latestAlert.source.substring(38)}
          </span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-400">{latestAlert.amount.toFixed(4)} ETH</span>
          <span className="text-slate-500">•</span>
          <span className="text-primary">Risk: {latestAlert.riskScore}</span>
        </div>
        <div className="text-xs text-slate-500">{new Date(latestAlert.timestamp).toLocaleTimeString()}</div>
      </div>
    </div>
  )
}
