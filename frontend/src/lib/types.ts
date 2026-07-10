// ─── KPI ─────────────────────────────────────────────────────────────────────

export interface KPI {
  id: string
  label: string
  value: string
  rawValue: number
  subNote: string
  trend: number // positive = up, negative = down
  color: 'green' | 'violet' | 'blue' | 'cyan'
  unit?: string
}

// ─── Spend ───────────────────────────────────────────────────────────────────

export interface MonthlySpend {
  month: string
  po: number
  invoiced: number
}

export interface SpendTypeSplit {
  name: string
  value: number
  pct: number
  color: string
}

export interface RegionSpend {
  region: string
  spend: number
  pct: number
}

// ─── Supplier ────────────────────────────────────────────────────────────────

export type RiskLevel = 'low' | 'medium' | 'high'
export type ESGTier = 'green' | 'amber' | 'red'
export type SupplierStatus = 'approved' | 'under-review' | 'suspended' | 'pending'

export interface Supplier {
  id: string
  name: string
  parent: string | null
  spend: number
  pos: number
  category: string
  region: string
  status: SupplierStatus
  risk: RiskLevel
  esg: ESGTier
  contracts: number
  duplicateFlag: boolean
}

// ─── Category ────────────────────────────────────────────────────────────────

export interface Category {
  id: string
  l1: string
  l2s: string[]
  spend: number
  coverage: number
  trend?: number
}

// ─── Contract ────────────────────────────────────────────────────────────────

export type ContractStatus = 'active' | 'expiring' | 'expired' | 'draft' | 'terminated'
export type RenewalAlert = '3-month' | '6-month' | '12-month' | 'expired' | 'none'

export interface Contract {
  id: string
  supplier: string
  supplierId: string
  title: string
  value: number
  currency: string
  region: string
  status: ContractStatus
  startDate: string
  endDate: string
  renewalAlert: RenewalAlert
  category: string
  offContractVariance: number
  coterm: string | null
}

// ─── Insight ─────────────────────────────────────────────────────────────────

export type InsightSeverity = 'amber' | 'red' | 'green' | 'blue'

export interface InsightCard {
  id: string
  severity: InsightSeverity
  title: string
  finding: string
  link: string
  linkLabel: string
}

// ─── Chat / Ask Lab ──────────────────────────────────────────────────────────

export type MessageRole = 'user' | 'assistant'
export type MessageType = 'text' | 'answer' | 'clarify' | 'progress'
export type VizType = 'bar-list' | 'trend-line' | 'table' | 'none'

export interface Citation {
  label: string
  index: number
  source: string
}

export interface BarListItem {
  label: string
  value: number
  formatted: string
}

export interface TableColumn {
  key: string
  label: string
  align?: 'left' | 'right' | 'center'
}

export interface TableRow {
  [key: string]: string | number
}

export interface InlineVizData {
  type: VizType
  title?: string
  barList?: BarListItem[]
  table?: {
    columns: TableColumn[]
    rows: TableRow[]
  }
  sparkline?: { month: string; value: number }[]
}

export interface SourceItem {
  name: string
  type: 'spend' | 'supplier' | 'contract' | 'category'
  records: number
  coverage: string
}

export interface AnswerMeta {
  confidence: 'High' | 'Medium' | 'Low'
  freshness: string
  sources: SourceItem[]
  viz?: InlineVizData
  citations?: Citation[]
  followUpQuestions?: string[]
}

export type ProgressStep =
  | 'Understanding'
  | 'Clarifying'
  | 'Planning'
  | 'Consulting Spend Data'
  | 'Consulting Supplier Master'
  | 'Consulting Contract Intelligence'
  | 'Synthesising'

export interface ClarifyOption {
  label: string
  value: string
}

export interface ClarifyData {
  question: string
  options: ClarifyOption[]
}

export interface ChatMessage {
  id: string
  role: MessageRole
  type: MessageType
  content: string
  timestamp: Date
  meta?: AnswerMeta
  clarify?: ClarifyData
  progressStep?: ProgressStep
  isStreaming?: boolean
}

export interface ChatSession {
  id: string
  title: string
  messages: ChatMessage[]
  createdAt: Date
  updatedAt: Date
}

export interface ChatHistoryItem {
  id: string
  title: string
  time: string
  messages: number
}

// ─── Agent Progress ──────────────────────────────────────────────────────────

export interface AgentProgressState {
  currentStep: ProgressStep | null
  completedSteps: ProgressStep[]
  isComplete: boolean
}

// ─── Command Palette ─────────────────────────────────────────────────────────

export type CommandGroup = 'recent' | 'navigation' | 'ai'

export interface CommandItem {
  id: string
  group: CommandGroup
  label: string
  description?: string
  icon?: string
  action: string
  shortcut?: string
}

// ─── Notification ────────────────────────────────────────────────────────────

export interface Notification {
  id: string
  title: string
  body: string
  time: string
  read: boolean
  severity: InsightSeverity
}

// ─── API ─────────────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T
  status: 'ok' | 'error'
  message?: string
}

export type SSEEventType = 'progress' | 'clarify' | 'answer' | 'error' | 'done'

export interface SSEEvent {
  type: SSEEventType
  payload: unknown
}
