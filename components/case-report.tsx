"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, FileText, Download } from "lucide-react"
import type { CaseFile } from "@/types"

interface CaseReportProps {
  caseFile: CaseFile
  onClose: () => void
}

export function CaseReport({ caseFile, onClose }: CaseReportProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <Card className="bg-slate-900 border-slate-800 p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500/10 p-2 rounded-lg border border-blue-500/30">
              <FileText className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{caseFile.caseId}</h2>
              <p className="text-sm text-slate-400">Forensic Case Report</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-xs text-slate-500 mb-1">Status</div>
              <Badge variant="outline">{caseFile.status}</Badge>
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-1">Chain</div>
              <div className="font-semibold">{caseFile.chain}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-1">Risk Score</div>
              <div className="font-semibold text-primary">{caseFile.riskScore}/100</div>
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-1">Created</div>
              <div className="font-semibold">{caseFile.createdAt}</div>
            </div>
          </div>

          <Card className="bg-slate-950/50 border-slate-800 p-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Suspect Wallet</h3>
            <div className="font-mono text-sm text-white break-all">{caseFile.suspectWallet}</div>
            <div className="mt-2 flex items-center gap-4 text-sm">
              <span className="text-slate-500">
                Role: <span className="text-white">{caseFile.role}</span>
              </span>
              <span className="text-slate-500">
                Exit: <span className="text-white">{caseFile.exitExchange}</span>
              </span>
            </div>
          </Card>

          <Card className="bg-slate-950/50 border-slate-800 p-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Detected Patterns</h3>
            <div className="space-y-2">
              {caseFile.evidence.patterns.map((pattern, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  <span className="text-slate-300">{pattern}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="bg-slate-950/50 border-slate-800 p-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Key Transactions</h3>
            <div className="space-y-2">
              {caseFile.evidence.transactions.map((tx, i) => (
                <div key={i} className="bg-slate-900/50 border border-slate-800 rounded p-3">
                  <div className="font-mono text-xs text-slate-500 mb-1">{tx.hash}</div>
                  <div className="flex items-center justify-between text-sm">
                    <Badge variant="outline" className="text-xs">
                      {tx.method}
                    </Badge>
                    <span className="font-mono text-white">{tx.value.toFixed(4)} ETH</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {caseFile.analystSummary && (
            <Card className="bg-slate-950/50 border-slate-800 p-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Analyst Summary</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{caseFile.analystSummary}</p>
            </Card>
          )}

          <div className="flex gap-3">
            <Button className="flex-1 gap-2">
              <Download className="w-4 h-4" />
              Export Report (PDF)
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
