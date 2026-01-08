import {
  type NetworkConfig,
  type WalletAnalysis,
  type ScamAlert,
  ScamClassification,
  EntityType,
  type CommunityReport,
  type Transaction,
  type GraphNode,
  type GraphLink,
} from "@/types"

declare global {
  interface Window {
    ethereum?: any
  }
}

export async function connectBrowserWallet(): Promise<string> {
  if (typeof window === "undefined" || !window.ethereum) {
    throw new Error("MetaMask not detected. Please install MetaMask extension.")
  }

  const accounts = await window.ethereum.request({
    method: "eth_requestAccounts",
  })

  if (!accounts || accounts.length === 0) {
    throw new Error("No accounts found")
  }

  return accounts[0]
}

export async function checkWalletConnection(): Promise<string | null> {
  if (typeof window === "undefined" || !window.ethereum) return null

  try {
    const accounts = await window.ethereum.request({
      method: "eth_accounts",
    })
    return accounts && accounts.length > 0 ? accounts[0] : null
  } catch {
    return null
  }
}

export async function performDeepAnalysis(address: string, networkConfig: NetworkConfig): Promise<WalletAnalysis> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 2000))

  // Generate simulated data for demonstration
  const riskScore = Math.floor(Math.random() * 100)
  const balance = Math.random() * 10
  const txCount = Math.floor(Math.random() * 1000) + 10

  const scamFlags: string[] = []
  if (riskScore > 70) scamFlags.push("RAPID_DISPERSION")
  if (riskScore > 60) scamFlags.push("MIXER_INTERACTION")
  if (riskScore > 50) scamFlags.push("FRESH_WALLET")
  if (riskScore > 80) scamFlags.push("FUNNEL_COLLECTION")

  let classification: ScamClassification
  if (riskScore >= 80) classification = ScamClassification.SCAM
  else if (riskScore >= 60) classification = ScamClassification.HIGH_RISK
  else if (riskScore >= 40) classification = ScamClassification.SUSPICIOUS
  else classification = ScamClassification.CLEAN

  // Generate graph
  const nodes: GraphNode[] = [{ id: address, type: EntityType.TARGET, riskScore, balance }]

  const links: GraphLink[] = []
  const numNodes = Math.floor(Math.random() * 10) + 5

  for (let i = 0; i < numNodes; i++) {
    const nodeId = `0x${Math.random().toString(16).substring(2, 42)}`
    const types = [EntityType.WALLET, EntityType.EXCHANGE, EntityType.MIXER, EntityType.VICTIM]
    const type = types[Math.floor(Math.random() * types.length)]

    nodes.push({
      id: nodeId,
      type,
      riskScore: Math.floor(Math.random() * 100),
      balance: Math.random() * 5,
      label: type === EntityType.EXCHANGE ? "Binance" : undefined,
    })

    links.push({
      source: Math.random() > 0.5 ? address : nodeId,
      target: Math.random() > 0.5 ? nodeId : address,
      value: Math.random() * 2,
      txHash: `0x${Math.random().toString(16).substring(2, 66)}`,
      timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    })
  }

  // Generate transactions
  const recentTransactions: Transaction[] = []
  for (let i = 0; i < 10; i++) {
    recentTransactions.push({
      hash: `0x${Math.random().toString(16).substring(2, 66)}`,
      from: Math.random() > 0.5 ? address : `0x${Math.random().toString(16).substring(2, 42)}`,
      to: Math.random() > 0.5 ? address : `0x${Math.random().toString(16).substring(2, 42)}`,
      value: Math.random() * 5,
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      method: ["transfer", "approve", "swap", "mint"][Math.floor(Math.random() * 4)],
    })
  }

  return {
    address,
    balance,
    txCount,
    firstSeen: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    lastSeen: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toLocaleDateString(),
    riskScore,
    scamFlags,
    heuristicClassification: classification,
    graph: { nodes, links },
    recentTransactions,
  }
}

export function startLiveMonitor(networkConfig: NetworkConfig, onAlert: (alert: ScamAlert) => void): () => void {
  const interval = setInterval(() => {
    if (Math.random() > 0.7) {
      const riskScore = Math.floor(Math.random() * 100)
      const flags: string[] = []

      if (riskScore > 70) flags.push("HIGH_VALUE")
      if (riskScore > 60) flags.push("SUSPICIOUS_PATTERN")

      let classification: ScamClassification
      if (riskScore >= 80) classification = ScamClassification.SCAM
      else if (riskScore >= 60) classification = ScamClassification.HIGH_RISK
      else if (riskScore >= 40) classification = ScamClassification.SUSPICIOUS
      else classification = ScamClassification.CLEAN

      const alert: ScamAlert = {
        id: `ALERT-${Date.now()}`,
        timestamp: Date.now(),
        txHash: `0x${Math.random().toString(16).substring(2, 66)}`,
        source: `0x${Math.random().toString(16).substring(2, 42)}`,
        destination: `0x${Math.random().toString(16).substring(2, 42)}`,
        amount: Math.random() * 10,
        riskScore,
        flags,
        classification,
      }

      onAlert(alert)
    }
  }, 5000)

  return () => clearInterval(interval)
}

export function getInitialReports(): CommunityReport[] {
  return [
    {
      id: "RPT-1",
      reporter: "CryptoVigilante",
      walletAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
      chain: "ETH",
      scamType: "drain",
      description: "Fake airdrop site that drained my wallet after signing",
      timestamp: Date.now() - 3600000,
      status: "VERIFIED",
      autoCheckResult: "HIGH_CONFIDENCE",
      trustScore: 92,
    },
    {
      id: "RPT-2",
      reporter: "Anonymous",
      walletAddress: "0x1234567890123456789012345678901234567890",
      chain: "ETH",
      scamType: "rug",
      description: "Token rug pull, liquidity removed after marketing campaign",
      timestamp: Date.now() - 7200000,
      status: "PENDING",
      autoCheckResult: "NEEDS_REVIEW",
      trustScore: 75,
    },
  ]
}
