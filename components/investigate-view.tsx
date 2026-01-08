"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, FileText, Fingerprint } from "lucide-react"
import {
  type NetworkConfig,
  type WalletAnalysis,
  type AnalysisStatus,
  type CaseFile,
  ScamClassification,
} from "@/types"
import { performDeepAnalysis } from "@/lib/blockchain-service"
import { ForceGraphVisualization } from "@/components/force-graph-visualization"

interface InvestigateViewProps {
  addressInput: string
  onAddressChange: (address: string) => void
  userWallet: string | null
  networkConfig: NetworkConfig
  onAnalyze: (data: WalletAnalysis) => void
  onCaseCreated: (caseFile: CaseFile) => void
}

export function InvestigateView({
  addressInput,
  onAddressChange,
  userWallet,
  networkConfig,
  onAnalyze,
  onCaseCreated,
}: InvestigateViewProps) {
  const [status, setStatus] = useState<AnalysisStatus>("idle")
  const [data, setData] = useState<WalletAnalysis | null>(null)
  const [log, setLog] = useState<string[]>([])

  const addLog = (msg: string) => setLog((prev) => [...prev, `> ${new Date().toLocaleTimeString()} - ${msg}`])

  const handleAnalyze = async () => {
    if (!addressInput) {
      alert("Please enter a valid Ethereum wallet address.")
      return
    }

    setStatus("analyzing")
    setLog([])
    setData(null)

    addLog(`INITIALIZING VULTURE PROTOCOL for ${addressInput}...`)
    addLog(`Using Network: ${networkConfig.name} via ${networkConfig.provider}...`)

    setTimeout(() => addLog(`Connecting to RPC Node: ${networkConfig.rpcUrl || "Auto-Resilient"}...`), 300)

    try {
      const result = await performDeepAnalysis(addressInput, networkConfig)

      addLog(`Graph Constructed: ${result.graph.nodes.length} Nodes, ${result.graph.links.length} Links`)
      addLog(`Transactions Fetched: ${result.recentTransactions.length} items`)
      addLog(`Risk Engine Result: ${result.riskScore}/100`)

      setData(result)
      onAnalyze(result)
      setStatus("complete")
      addLog(`ANALYSIS COMPLETE. Classification: ${result.heuristicClassification}`)
    } catch (e: any) {
      setStatus("error")
      addLog(`ERROR: Analysis failed. ${e.message || e}`)
      console.error(e)
    }
  }

  const createCaseFile = () => {
    if (!data) return

    const caseFile: CaseFile = {
      caseId: `CASE-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000)}`,
      status: data.riskScore > 80 ? "SCAM_CONFIRMED" : "INVESTIGATING",
      createdAt: new Date().toLocaleDateString(),
      chain: "ETH",
      suspectWallet: data.address,
      role: "Unknown",
      riskScore: data.riskScore,
      exitExchange: "None Detected",
      evidence: {
        patterns: data.scamFlags,
        transactions: data.recentTransactions.slice(0, 5),
      },
      analystSummary: "Case created from forensic analysis.",
    }

    onCaseCreated(caseFile)
  }

  const getRiskColor = (cls: ScamClassification) => {
    switch (cls) {
      case ScamClassification.SCAM:
        return "text-red-500 border-red-500 bg-red-950/20"
      case ScamClassification.HIGH_RISK:
        return "text-orange-500 border-orange-500 bg-orange-950/20"
      case ScamClassification.SUSPICIOUS:
        return "text-yellow-500 border-yellow-500 bg-yellow-950/20"
      default:
        return "text-emerald-500 border-emerald-500 bg-emerald-950/20"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Wallet Investigation</h1>
        <p className="text-slate-400">Deep forensic analysis of blockchain transactions</p>
      </div>

      <Card className="bg-slate-900/50 border-slate-800 p-6 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-slate-800 via-primary to-slate-800 group-hover:via-primary transition-all duration-1000"></div>
        <label className="block text-sm font-medium text-slate-400 mb-2 uppercase tracking-widest text-xs">
          Target Wallet Address
        </label>
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
            <Input
              type="text"
              value={addressInput}
              onChange={(e) => onAddressChange(e.target.value)}
              className="w-full bg-slate-950 border-slate-700 pl-10 pr-4 py-6 text-slate-200 font-mono text-lg"
              placeholder="0x..."
            />
          </div>
          <Button onClick={handleAnalyze} disabled={status === "analyzing"} size="lg" className="px-8">
            {status === "analyzing" ? "Hunting..." : "Investigate"}
          </Button>
        </div>
        {userWallet && (
          <div className="mt-2 text-xs text-right">
            <button onClick={() => onAddressChange(userWallet)} className="text-emerald-500 hover:underline">
              Analyze My Connected Wallet
            </button>
          </div>
        )}
      </Card>

      {status === "analyzing" && (
        <Card className="bg-black border-primary/30 p-6 font-mono text-sm h-48 overflow-y-auto">
          {log.map((line, i) => (
            <div key={i} className="text-primary mb-1 border-l-2 border-primary/50 pl-2">
              {line}
            </div>
          ))}
          <div className="animate-pulse text-primary">_</div>
        </Card>
      )}

      {status === "complete" && data && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-6">
            <Card
              className={`rounded-xl border-2 p-6 relative overflow-hidden ${getRiskColor(data.heuristicClassification)}`}
            >
              <div className="absolute -right-6 -top-6 text-9xl opacity-10 rotate-12 font-black select-none">
                {data.riskScore}
              </div>

              <h3 className="text-sm font-black uppercase tracking-widest mb-4 flex items-center gap-2 opacity-80">
                <Fingerprint className="w-5 h-5" /> Forensic Verdict
              </h3>

              <div className="text-4xl font-black tracking-tighter mb-1 uppercase">
                {data.heuristicClassification.replace("_", " ")}
              </div>

              <div className="flex items-center gap-2 mb-6 opacity-75 font-mono text-sm">
                Risk Score: <span className="font-bold text-lg">{data.riskScore}</span> / 100
              </div>

              <div className="space-y-2 mt-4 pt-4 border-t border-current/20">
                {data.scamFlags.map((factor, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide bg-black/20 p-2 rounded"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-current"></div>
                    {factor}
                  </div>
                ))}
              </div>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <h3 className="text-sm font-bold uppercase tracking-widest mb-4 text-slate-400">Wallet Profile</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Balance</span>
                  <span className="font-mono text-white">{data.balance.toFixed(4)} ETH</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Transactions</span>
                  <span className="font-mono text-white">{data.txCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">First Seen</span>
                  <span className="font-mono text-white">{data.firstSeen}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Last Active</span>
                  <span className="font-mono text-white">{data.lastSeen}</span>
                </div>
              </div>
            </Card>

            <Button onClick={createCaseFile} className="w-full gap-2">
              <FileText className="w-4 h-4" />
              Create Case File
            </Button>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <h3 className="text-sm font-bold uppercase tracking-widest mb-4 text-slate-400">Transaction Graph</h3>
              <div className="bg-black rounded-lg border border-slate-800" style={{ height: "400px" }}>
                <ForceGraphVisualization nodes={data.graph.nodes} links={data.graph.links} />
              </div>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <h3 className="text-sm font-bold uppercase tracking-widest mb-4 text-slate-400">Recent Transactions</h3>
              <div className="space-y-2">
                {data.recentTransactions.slice(0, 5).map((tx, i) => (
                  <div key={i} className="bg-slate-950/50 border border-slate-800 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs text-slate-500">{tx.hash.substring(0, 16)}...</span>
                      <Badge variant="outline" className="text-xs">
                        {tx.method}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">Amount</span>
                      <span className="font-mono text-white">{tx.value.toFixed(4)} ETH</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
