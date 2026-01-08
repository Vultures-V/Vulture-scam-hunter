"use client"

import { useState, useEffect } from "react"
import { Skull, LayoutDashboard, Radar, PlusCircle, Settings, Wallet, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dashboard } from "@/components/dashboard"
import { InvestigateView } from "@/components/investigate-view"
import { ReportView } from "@/components/report-view"
import { LiveMonitor } from "@/components/live-monitor"
import { NetworkSettings } from "@/components/network-settings"
import { CaseReport } from "@/components/case-report"
import type {
  NetworkConfig,
  ScamAlert,
  CaseFile,
  CommunityReport,
  WalletAnalysis,
  AnalysisStatus,
  AiScamReport,
} from "@/types"
import {
  connectBrowserWallet,
  checkWalletConnection,
  startLiveMonitor,
  getInitialReports,
} from "@/lib/blockchain-service"

type ViewState = "DASHBOARD" | "INVESTIGATE" | "REPORT"

export function VultureScamHunter() {
  const [currentView, setCurrentView] = useState<ViewState>("DASHBOARD")
  const [showSettings, setShowSettings] = useState(false)

  const [networkConfig, setNetworkConfig] = useState<NetworkConfig>({
    name: "Ethereum Mainnet",
    chainId: 1,
    symbol: "ETH",
    rpcUrl: "https://rpc.ankr.com/eth",
    wsUrl: "wss://ethereum.publicnode.com",
    provider: "CUSTOM",
    status: "CONNECTED",
  })

  const [userWallet, setUserWallet] = useState<string | null>(null)
  const [addressInput, setAddressInput] = useState("")
  const [status, setStatus] = useState<AnalysisStatus>("idle")
  const [data, setData] = useState<WalletAnalysis | null>(null)
  const [log, setLog] = useState<string[]>([])
  const [aiReport, setAiReport] = useState<AiScamReport | null>(null)
  const [isAiThinking, setIsAiThinking] = useState(false)

  const [liveAlerts, setLiveAlerts] = useState<ScamAlert[]>([])
  const [cases, setCases] = useState<CaseFile[]>([])
  const [reports, setReports] = useState<CommunityReport[]>(getInitialReports())
  const [currentCase, setCurrentCase] = useState<CaseFile | null>(null)
  const [showCaseReport, setShowCaseReport] = useState(false)

  useEffect(() => {
    const initWallet = async () => {
      const connectedAddr = await checkWalletConnection()
      if (connectedAddr) setUserWallet(connectedAddr)
    }
    initWallet()
  }, [])

  useEffect(() => {
    const unsubscribe = startLiveMonitor(networkConfig, (alert) => {
      setLiveAlerts((prev) => [...prev, alert].slice(-20))
    })
    return () => unsubscribe()
  }, [networkConfig])

  const handleWalletConnect = async () => {
    if (userWallet) {
      if (confirm("Disconnect wallet from Vulture session?")) {
        setUserWallet(null)
      }
    } else {
      try {
        const addr = await connectBrowserWallet()
        setUserWallet(addr)
      } catch (e: any) {
        alert(e.message)
      }
    }
  }

  const handleSearch = (address: string) => {
    setAddressInput(address)
    setCurrentView("INVESTIGATE")
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-primary selection:text-primary-foreground relative flex flex-col pt-10">
      {showSettings && (
        <NetworkSettings
          config={networkConfig}
          onSave={(cfg) => {
            setNetworkConfig(cfg)
            setShowSettings(false)
          }}
          onClose={() => setShowSettings(false)}
        />
      )}

      <LiveMonitor alerts={liveAlerts} />

      {showCaseReport && currentCase && <CaseReport caseFile={currentCase} onClose={() => setShowCaseReport(false)} />}

      <header className="border-b border-primary/30 bg-slate-900/80 backdrop-blur-md sticky top-10 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-full border border-primary/50">
              <Skull className="text-primary w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-wider text-slate-100 hidden sm:inline">
              VULTURE <span className="text-primary">SCAM HUNTER</span>{" "}
              <span className="text-xs text-slate-500 font-mono align-top ml-1">v2.1</span>
            </span>
            <span className="font-bold text-xl tracking-wider text-slate-100 sm:hidden">VULTURE</span>
          </div>

          <nav className="flex items-center gap-2">
            <Button
              variant={currentView === "DASHBOARD" ? "default" : "ghost"}
              size="sm"
              onClick={() => setCurrentView("DASHBOARD")}
              className="hidden md:flex gap-2"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden lg:inline">Command Center</span>
            </Button>
            <Button
              variant={currentView === "INVESTIGATE" ? "default" : "ghost"}
              size="sm"
              onClick={() => setCurrentView("INVESTIGATE")}
              className="hidden md:flex gap-2"
            >
              <Radar className="w-4 h-4" />
              <span className="hidden lg:inline">Investigate</span>
            </Button>
            <Button
              variant={currentView === "REPORT" ? "default" : "ghost"}
              size="sm"
              onClick={() => setCurrentView("REPORT")}
              className="hidden md:flex gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden lg:inline">Report</span>
            </Button>

            <div className="w-px h-6 bg-slate-800 mx-2 hidden md:block"></div>

            <Button
              onClick={handleWalletConnect}
              variant={userWallet ? "outline" : "default"}
              size="sm"
              className="gap-2 group"
            >
              {userWallet ? (
                <>
                  <Wallet className="w-4 h-4 group-hover:hidden" />
                  <LogOut className="w-4 h-4 hidden group-hover:block" />
                  <span className="font-mono group-hover:hidden">
                    {userWallet.substring(0, 6)}...{userWallet.substring(38)}
                  </span>
                  <span className="hidden group-hover:inline">Disconnect</span>
                </>
              ) : (
                <>
                  <Wallet className="w-4 h-4" />
                  <span className="hidden sm:inline">Connect Wallet</span>
                </>
              )}
            </Button>

            <Button variant="ghost" size="icon" onClick={() => setShowSettings(true)} title="Network Configuration">
              <Settings className="w-5 h-5" />
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {currentView === "DASHBOARD" && (
          <Dashboard
            alerts={liveAlerts}
            cases={cases}
            reports={reports}
            networkConfig={networkConfig}
            onInspectAlert={(alert) => handleSearch(alert.source)}
            onOpenCase={(c) => {
              setCurrentCase(c)
              setShowCaseReport(true)
            }}
            onSearch={handleSearch}
          />
        )}

        {currentView === "REPORT" && (
          <ReportView
            onReportSubmitted={(newReport) => {
              setReports((prev) => [newReport, ...prev])
              if (newReport.autoCheckResult === "HIGH_CONFIDENCE") {
                setTimeout(() => {
                  alert(
                    `Auto-Check Alert: High confidence scam reported for ${newReport.walletAddress}. Starting investigation queue.`,
                  )
                }, 1000)
              }
              setCurrentView("DASHBOARD")
            }}
          />
        )}

        {currentView === "INVESTIGATE" && (
          <InvestigateView
            addressInput={addressInput}
            onAddressChange={setAddressInput}
            userWallet={userWallet}
            networkConfig={networkConfig}
            onAnalyze={setData}
            onCaseCreated={(caseFile) => {
              setCases((prev) => [caseFile, ...prev])
              setCurrentCase(caseFile)
              setShowCaseReport(true)
            }}
          />
        )}
      </main>
    </div>
  )
}
