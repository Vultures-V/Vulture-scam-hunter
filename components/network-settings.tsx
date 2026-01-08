"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X } from "lucide-react"
import type { NetworkConfig } from "@/types"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface NetworkSettingsProps {
  config: NetworkConfig
  onSave: (config: NetworkConfig) => void
  onClose: () => void
}

export function NetworkSettings({ config, onSave, onClose }: NetworkSettingsProps) {
  const [editedConfig, setEditedConfig] = useState<NetworkConfig>(config)

  const handleSave = () => {
    onSave(editedConfig)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <Card className="bg-slate-900 border-slate-800 p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Network Configuration</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="network-name">Network Name</Label>
            <Input
              id="network-name"
              value={editedConfig.name}
              onChange={(e) => setEditedConfig({ ...editedConfig, name: e.target.value })}
              className="bg-slate-950 border-slate-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="chain-id">Chain ID</Label>
              <Input
                id="chain-id"
                type="number"
                value={editedConfig.chainId}
                onChange={(e) => setEditedConfig({ ...editedConfig, chainId: Number.parseInt(e.target.value) })}
                className="bg-slate-950 border-slate-700"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="symbol">Symbol</Label>
              <Input
                id="symbol"
                value={editedConfig.symbol}
                onChange={(e) => setEditedConfig({ ...editedConfig, symbol: e.target.value })}
                className="bg-slate-950 border-slate-700"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="rpc-url">RPC URL</Label>
            <Input
              id="rpc-url"
              value={editedConfig.rpcUrl}
              onChange={(e) => setEditedConfig({ ...editedConfig, rpcUrl: e.target.value })}
              className="bg-slate-950 border-slate-700 font-mono text-sm"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="ws-url">WebSocket URL</Label>
            <Input
              id="ws-url"
              value={editedConfig.wsUrl}
              onChange={(e) => setEditedConfig({ ...editedConfig, wsUrl: e.target.value })}
              className="bg-slate-950 border-slate-700 font-mono text-sm"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="provider">Provider</Label>
            <Select
              value={editedConfig.provider}
              onValueChange={(value: any) => setEditedConfig({ ...editedConfig, provider: value })}
            >
              <SelectTrigger className="bg-slate-950 border-slate-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALCHEMY">Alchemy</SelectItem>
                <SelectItem value="INFURA">Infura</SelectItem>
                <SelectItem value="ANKR">Ankr</SelectItem>
                <SelectItem value="CUSTOM">Custom</SelectItem>
                <SelectItem value="SIMULATION">Simulation</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="explorer-api">Explorer API Key (Optional)</Label>
            <Input
              id="explorer-api"
              value={editedConfig.explorerApiKey || ""}
              onChange={(e) => setEditedConfig({ ...editedConfig, explorerApiKey: e.target.value })}
              placeholder="Enter Etherscan API key for enhanced features"
              className="bg-slate-950 border-slate-700 font-mono text-sm"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={handleSave} className="flex-1">
              Save Configuration
            </Button>
            <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
              Cancel
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
