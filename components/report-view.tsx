"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ShieldAlert } from "lucide-react"
import type { CommunityReport } from "@/types"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ReportViewProps {
  onReportSubmitted: (report: CommunityReport) => void
}

export function ReportView({ onReportSubmitted }: ReportViewProps) {
  const [reporter, setReporter] = useState("")
  const [walletAddress, setWalletAddress] = useState("")
  const [chain, setChain] = useState("ETH")
  const [scamType, setScamType] = useState<"drain" | "fake_site" | "rug" | "airdrop" | "other">("drain")
  const [txHash, setTxHash] = useState("")
  const [description, setDescription] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newReport: CommunityReport = {
      id: `RPT-${Date.now()}`,
      reporter: reporter || "Anonymous",
      walletAddress,
      chain,
      scamType,
      txHash: txHash || undefined,
      description,
      timestamp: Date.now(),
      status: "PENDING",
      autoCheckResult: Math.random() > 0.7 ? "HIGH_CONFIDENCE" : "NEEDS_REVIEW",
      trustScore: Math.floor(Math.random() * 40) + 60,
    }

    onReportSubmitted(newReport)

    // Reset form
    setReporter("")
    setWalletAddress("")
    setTxHash("")
    setDescription("")
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
          <ShieldAlert className="w-8 h-8 text-primary" />
          Community Intelligence Reporting
        </h1>
        <p className="text-slate-400">
          Submit evidence of scam activity. The Vulture Verification Engine will process your report.
        </p>
      </div>

      <Card className="bg-slate-900/50 border-slate-800 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="reporter">Reporter Name (Optional)</Label>
              <Input
                id="reporter"
                value={reporter}
                onChange={(e) => setReporter(e.target.value)}
                placeholder="Anonymous"
                className="bg-slate-950 border-slate-700"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="chain">Chain</Label>
              <Select value={chain} onValueChange={setChain}>
                <SelectTrigger className="bg-slate-950 border-slate-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ETH">Ethereum</SelectItem>
                  <SelectItem value="BSC">BSC</SelectItem>
                  <SelectItem value="POLYGON">Polygon</SelectItem>
                  <SelectItem value="ARBITRUM">Arbitrum</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="walletAddress">Suspected Wallet Address *</Label>
            <Input
              id="walletAddress"
              value={walletAddress}
              onChange={(e) => setWalletAddress(e.target.value)}
              placeholder="0x..."
              required
              className="bg-slate-950 border-slate-700 font-mono"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="scamType">Scam Type</Label>
              <Select value={scamType} onValueChange={(value: any) => setScamType(value)}>
                <SelectTrigger className="bg-slate-950 border-slate-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="drain">Wallet Drainer</SelectItem>
                  <SelectItem value="fake_site">Fake Website</SelectItem>
                  <SelectItem value="rug">Rug Pull</SelectItem>
                  <SelectItem value="airdrop">Fake Airdrop</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="txHash">Transaction Hash (Optional)</Label>
              <Input
                id="txHash"
                value={txHash}
                onChange={(e) => setTxHash(e.target.value)}
                placeholder="0x..."
                className="bg-slate-950 border-slate-700 font-mono"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the scam activity, how you discovered it, and any other relevant details..."
              required
              rows={6}
              className="bg-slate-950 border-slate-700"
            />
          </div>

          <Button type="submit" size="lg" className="w-full">
            Submit Report
          </Button>
        </form>
      </Card>

      <Card className="bg-blue-950/20 border-blue-900/30 p-4">
        <div className="flex gap-3">
          <ShieldAlert className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-200">
            <div className="font-semibold mb-1">Privacy Notice</div>
            <div className="text-blue-300/80">
              All reports are processed through our verification engine. High-confidence reports are automatically
              flagged for investigation. Your identity remains anonymous unless you choose to provide it.
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
