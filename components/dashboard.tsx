"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Activity, AlertTriangle, FileText, Search, Shield, Eye } from "lucide-react"
import { type ScamAlert, type CaseFile, type CommunityReport, type NetworkConfig, ScamClassification } from "@/types"
import { useState } from "react"

interface DashboardProps {
  alerts: ScamAlert[]
  cases: CaseFile[]
  reports: CommunityReport[]
  networkConfig: NetworkConfig
  onInspectAlert: (alert: ScamAlert) => void
  onOpenCase: (caseFile: CaseFile) => void
  onSearch: (address: string) => void
}

export function Dashboard({
  alerts,
  cases,
  reports,
  networkConfig,
  onInspectAlert,
  onOpenCase,
  onSearch,
}: DashboardProps) {
  const [searchInput, setSearchInput] = useState("")

  const getRiskColor = (cls: ScamClassification) => {
    switch (cls) {
      case ScamClassification.SCAM:
        return "destructive"
      case ScamClassification.HIGH_RISK:
        return "default"
      case ScamClassification.SUSPICIOUS:
        return "secondary"
      default:
        return "outline"
    }
  }

  const handleQuickSearch = () => {
    if (searchInput) {
      onSearch(searchInput)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Command Center</h1>
          <p className="text-slate-400">Real-time blockchain forensics and threat intelligence</p>
        </div>
        <Card className="bg-card/50 border-primary/20 p-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <div>
              <div className="text-xs text-muted-foreground">Network Status</div>
              <div className="font-semibold">{networkConfig.name}</div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="bg-slate-900/50 border-slate-800 p-6">
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
            <Input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleQuickSearch()}
              className="w-full bg-slate-950 border-slate-700 pl-10 pr-4 py-6 text-slate-200 font-mono text-lg"
              placeholder="Enter wallet address to investigate..."
            />
          </div>
          <Button onClick={handleQuickSearch} size="lg" className="px-8">
            Investigate
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/20 p-6">
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="w-8 h-8 text-primary" />
            <span className="text-3xl font-bold text-white">{alerts.length}</span>
          </div>
          <div className="text-sm text-muted-foreground">Live Alerts</div>
          <div className="text-xs text-primary mt-1">Last 24 hours</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20 p-6">
          <div className="flex items-center justify-between mb-2">
            <FileText className="w-8 h-8 text-blue-500" />
            <span className="text-3xl font-bold text-white">{cases.length}</span>
          </div>
          <div className="text-sm text-muted-foreground">Active Cases</div>
          <div className="text-xs text-blue-500 mt-1">Under investigation</div>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/20 p-6">
          <div className="flex items-center justify-between mb-2">
            <Shield className="w-8 h-8 text-emerald-500" />
            <span className="text-3xl font-bold text-white">{reports.length}</span>
          </div>
          <div className="text-sm text-muted-foreground">Community Reports</div>
          <div className="text-xs text-emerald-500 mt-1">Crowdsourced intel</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-slate-900/50 border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Recent Alerts
            </h2>
          </div>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {alerts.slice(0, 10).map((alert) => (
              <div
                key={alert.id}
                className="bg-slate-950/50 border border-slate-800 rounded-lg p-3 hover:border-primary/50 transition-colors cursor-pointer group"
                onClick={() => onInspectAlert(alert)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant={getRiskColor(alert.classification)} className="text-xs">
                        {alert.classification}
                      </Badge>
                      <span className="text-xs text-slate-500">{new Date(alert.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <div className="font-mono text-xs text-slate-400 truncate">
                      {alert.source.substring(0, 8)}...{alert.source.substring(38)}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {alert.amount.toFixed(4)} ETH • Risk: {alert.riskScore}
                    </div>
                  </div>
                  <Eye className="w-4 h-4 text-slate-600 group-hover:text-primary transition-colors" />
                </div>
              </div>
            ))}
            {alerts.length === 0 && (
              <div className="text-center py-8 text-slate-500">No alerts detected yet. Monitoring in progress...</div>
            )}
          </div>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-500" />
              Case Files
            </h2>
          </div>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {cases.map((caseFile) => (
              <div
                key={caseFile.caseId}
                className="bg-slate-950/50 border border-slate-800 rounded-lg p-3 hover:border-blue-500/50 transition-colors cursor-pointer group"
                onClick={() => onOpenCase(caseFile)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-sm text-white">{caseFile.caseId}</span>
                      <Badge variant="outline" className="text-xs">
                        {caseFile.status}
                      </Badge>
                    </div>
                    <div className="font-mono text-xs text-slate-400 truncate">
                      {caseFile.suspectWallet.substring(0, 10)}...{caseFile.suspectWallet.substring(36)}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      Risk: {caseFile.riskScore} • {caseFile.role}
                    </div>
                  </div>
                  <Eye className="w-4 h-4 text-slate-600 group-hover:text-blue-500 transition-colors" />
                </div>
              </div>
            ))}
            {cases.length === 0 && (
              <div className="text-center py-8 text-slate-500">
                No case files created yet. Start an investigation to create one.
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
