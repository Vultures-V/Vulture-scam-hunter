export enum EntityType {
  TARGET = "TARGET",
  EXCHANGE = "EXCHANGE",
  MIXER = "MIXER",
  WALLET = "WALLET",
  CONTRACT = "CONTRACT",
  VICTIM = "VICTIM",
  COLLECTOR = "COLLECTOR",
  INTERMEDIARY = "INTERMEDIARY",
}

export enum ScamClassification {
  CLEAN = "CLEAN",
  SUSPICIOUS = "SUSPICIOUS",
  HIGH_RISK = "HIGH_RISK",
  SCAM = "SCAM",
}

export interface GraphNode {
  id: string
  type: EntityType
  label?: string
  riskScore: number
  balance: number
}

export interface GraphLink {
  source: string
  target: string
  value: number
  txHash: string
  timestamp: string
}

export interface Transaction {
  hash: string
  from: string
  to: string
  value: number
  timestamp: string
  method: string
}

export interface WalletAnalysis {
  address: string
  balance: number
  txCount: number
  firstSeen: string
  lastSeen: string
  riskScore: number
  scamFlags: string[]
  heuristicClassification: ScamClassification
  graph: {
    nodes: GraphNode[]
    links: GraphLink[]
  }
  recentTransactions: Transaction[]
}

export interface AiScamReport {
  classification: "CLEAN" | "SUSPICIOUS" | "SCAM"
  wallet_role?: string
  exit_exchange?: string
  confidence: string
  evidence: string[]
  recommended_actions: string[]
  summary?: string
}

export interface ScamAlert {
  id: string
  timestamp: number
  txHash: string
  source: string
  destination: string
  amount: number
  riskScore: number
  flags: string[]
  classification: ScamClassification
}

export type CaseStatus = "NEW" | "INVESTIGATING" | "SCAM_CONFIRMED" | "REPORTED" | "CLOSED"

export interface CaseFile {
  caseId: string
  status: CaseStatus
  createdAt: string
  chain: string
  suspectWallet: string
  role: string
  riskScore: number
  exitExchange: string
  evidence: {
    patterns: string[]
    transactions: Transaction[]
  }
  analystSummary?: string
}

export interface CommunityReport {
  id: string
  reporter: string
  walletAddress: string
  chain: string
  scamType: "drain" | "fake_site" | "rug" | "airdrop" | "other"
  txHash?: string
  description: string
  timestamp: number
  status: "PENDING" | "VERIFIED" | "REJECTED"
  autoCheckResult: "HIGH_CONFIDENCE" | "NEEDS_REVIEW" | "FALSE_REPORT"
  trustScore: number
}

export interface NetworkConfig {
  name: string
  chainId: number
  symbol: string
  rpcUrl: string
  wsUrl: string
  explorerApiKey?: string
  provider: "ALCHEMY" | "INFURA" | "ANKR" | "CUSTOM" | "SIMULATION"
  status: "CONNECTED" | "DISCONNECTED" | "RATE_LIMITED"
}

export type AnalysisStatus = "idle" | "analyzing" | "complete" | "error"

export interface WalletState {
  address: string | null
  isConnected: boolean
  chainId?: string
  isConnecting: boolean
}
