import type {
  KPI,
  MonthlySpend,
  SpendTypeSplit,
  Supplier,
  Category,
  Contract,
  InsightCard,
  ChatHistoryItem,
  Notification,
  RegionSpend,
} from './types'

// ─── KPIs ─────────────────────────────────────────────────────────────────────

export const SEED_KPIS: KPI[] = [
  {
    id: 'kpi-001',
    label: 'Total Spend',
    value: '$215.3M',
    rawValue: 215300000,
    subNote: 'FY 2024',
    trend: 11.2,
    color: 'green',
    unit: 'USD',
  },
  {
    id: 'kpi-002',
    label: 'PO Spend',
    value: '$187.4M',
    rawValue: 187400000,
    subNote: '86.9% of total',
    trend: 9.8,
    color: 'green',
    unit: 'USD',
  },
  {
    id: 'kpi-003',
    label: 'Invoiced',
    value: '$163.8M',
    rawValue: 163800000,
    subNote: '87.4% of PO',
    trend: 8.3,
    color: 'cyan',
    unit: 'USD',
  },
  {
    id: 'kpi-004',
    label: 'Purchase Orders',
    value: '4,821',
    rawValue: 4821,
    subNote: '+312 vs prior period',
    trend: 6.9,
    color: 'violet',
    unit: 'POs',
  },
  {
    id: 'kpi-005',
    label: 'PO Lines',
    value: '18,406',
    rawValue: 18406,
    subNote: 'Across all categories',
    trend: 4.2,
    color: 'violet',
    unit: 'Lines',
  },
  {
    id: 'kpi-006',
    label: 'Active Suppliers',
    value: '214',
    rawValue: 214,
    subNote: '18 new this period',
    trend: 9.2,
    color: 'blue',
    unit: 'Suppliers',
  },
]

// ─── Monthly Spend Trend ──────────────────────────────────────────────────────

export const SEED_MONTHLY_SPEND: MonthlySpend[] = [
  { month: 'Jan', po: 14.2, invoiced: 12.1 },
  { month: 'Feb', po: 13.8, invoiced: 11.9 },
  { month: 'Mar', po: 15.6, invoiced: 13.4 },
  { month: 'Apr', po: 14.9, invoiced: 13.0 },
  { month: 'May', po: 15.1, invoiced: 13.2 },
  { month: 'Jun', po: 16.4, invoiced: 14.8 },
  { month: 'Jul', po: 15.8, invoiced: 13.9 },
  { month: 'Aug', po: 16.2, invoiced: 14.5 },
  { month: 'Sep', po: 17.1, invoiced: 15.3 },
  { month: 'Oct', po: 18.3, invoiced: 16.4 },
  { month: 'Nov', po: 19.8, invoiced: 17.9 },
  { month: 'Dec', po: 22.4, invoiced: 20.1 },
]

// ─── Spend Type Split ─────────────────────────────────────────────────────────

export const SEED_SPEND_TYPE: SpendTypeSplit[] = [
  { name: 'Own Use', value: 124874000, pct: 58, color: '#0072CE' },
  { name: 'Resale', value: 47366000, pct: 22, color: '#00B8D4' },
  { name: 'Intercompany', value: 27989000, pct: 13, color: '#7C5CFC' },
  { name: 'Unknown', value: 15071000, pct: 7, color: '#94A3B8' },
]

// ─── Suppliers ────────────────────────────────────────────────────────────────

export const SEED_SUPPLIERS: Supplier[] = [
  {
    id: 'sup-001',
    name: 'Microsoft Corporation',
    parent: null,
    spend: 34200000,
    pos: 412,
    category: 'Software/Licensing',
    region: 'Americas',
    status: 'approved',
    risk: 'low',
    esg: 'green',
    contracts: 3,
    duplicateFlag: false,
  },
  {
    id: 'sup-002',
    name: 'Dell Technologies Inc',
    parent: null,
    spend: 28700000,
    pos: 387,
    category: 'IT Hardware',
    region: 'Americas',
    status: 'approved',
    risk: 'low',
    esg: 'amber',
    contracts: 2,
    duplicateFlag: false,
  },
  {
    id: 'sup-003',
    name: 'Cisco Systems Inc',
    parent: null,
    spend: 21300000,
    pos: 298,
    category: 'IT Hardware',
    region: 'Americas',
    status: 'approved',
    risk: 'low',
    esg: 'green',
    contracts: 2,
    duplicateFlag: false,
  },
  {
    id: 'sup-004',
    name: 'TD SYNNEX Corporation',
    parent: null,
    spend: 18900000,
    pos: 521,
    category: 'IT Hardware',
    region: 'Americas',
    status: 'approved',
    risk: 'medium',
    esg: 'amber',
    contracts: 1,
    duplicateFlag: false,
  },
  {
    id: 'sup-005',
    name: 'Ingram Micro Inc',
    parent: null,
    spend: 16400000,
    pos: 478,
    category: 'IT Hardware',
    region: 'Americas',
    status: 'approved',
    risk: 'medium',
    esg: 'amber',
    contracts: 1,
    duplicateFlag: true,
  },
  {
    id: 'sup-006',
    name: 'Ingram Micro EMEA',
    parent: 'sup-005',
    spend: 9200000,
    pos: 213,
    category: 'IT Hardware',
    region: 'EMEA',
    status: 'under-review',
    risk: 'medium',
    esg: 'amber',
    contracts: 0,
    duplicateFlag: true,
  },
  {
    id: 'sup-007',
    name: 'Arrow Electronics',
    parent: null,
    spend: 12800000,
    pos: 189,
    category: 'IT Hardware',
    region: 'Americas',
    status: 'approved',
    risk: 'low',
    esg: 'green',
    contracts: 2,
    duplicateFlag: false,
  },
  {
    id: 'sup-008',
    name: 'Westcon-Comstor',
    parent: null,
    spend: 9100000,
    pos: 156,
    category: 'IT Services',
    region: 'EMEA',
    status: 'approved',
    risk: 'medium',
    esg: 'red',
    contracts: 1,
    duplicateFlag: false,
  },
]

// ─── Categories ───────────────────────────────────────────────────────────────

export const SEED_CATEGORIES: Category[] = [
  {
    id: 'cat-001',
    l1: 'IT Hardware',
    l2s: ['Servers', 'Networking Equipment', 'Storage', 'End-user Devices', 'Peripherals'],
    spend: 58400000,
    coverage: 94,
    trend: 18,
  },
  {
    id: 'cat-002',
    l1: 'Software & Licensing',
    l2s: ['Cloud SaaS', 'On-premise Licenses', 'Open Source Support', 'Security Software'],
    spend: 42100000,
    coverage: 89,
    trend: 9,
  },
  {
    id: 'cat-003',
    l1: 'IT Services',
    l2s: ['Managed Services', 'Professional Services', 'Staff Augmentation', 'JAVA Services', 'Cloud Operations'],
    spend: 36800000,
    coverage: 82,
    trend: 5,
  },
  {
    id: 'cat-004',
    l1: 'Professional Services',
    l2s: ['Consulting', 'Legal', 'Audit & Compliance', 'Training'],
    spend: 22300000,
    coverage: 77,
    trend: -2,
  },
  {
    id: 'cat-005',
    l1: 'Facilities',
    l2s: ['Office Leases', 'Utilities', 'Security Services', 'Cleaning'],
    spend: 18700000,
    coverage: 91,
    trend: 3,
  },
  {
    id: 'cat-006',
    l1: 'Logistics & Supply Chain',
    l2s: ['Freight', 'Last Mile', 'Warehousing', 'Customs'],
    spend: 14200000,
    coverage: 88,
    trend: 7,
  },
  {
    id: 'cat-007',
    l1: 'Global Unclassified',
    l2s: ['Pending Classification', 'Cross-entity', 'Intercompany Recharges'],
    spend: 8900000,
    coverage: 31,
    trend: -15,
  },
  {
    id: 'cat-008',
    l1: 'Marketing & Events',
    l2s: ['Digital Advertising', 'Events', 'Creative Services'],
    spend: 6400000,
    coverage: 85,
    trend: 12,
  },
  {
    id: 'cat-009',
    l1: 'HR & Workforce',
    l2s: ['Recruitment', 'Benefits Admin', 'Payroll Services'],
    spend: 5100000,
    coverage: 79,
    trend: 4,
  },
  {
    id: 'cat-010',
    l1: 'Finance & Admin',
    l2s: ['Banking Services', 'Insurance', 'Tax Advisory'],
    spend: 3400000,
    coverage: 88,
    trend: 1,
  },
]

// ─── Contracts ────────────────────────────────────────────────────────────────

export const SEED_CONTRACTS: Contract[] = [
  {
    id: 'con-001',
    supplier: 'Microsoft Corporation',
    supplierId: 'sup-001',
    title: 'Enterprise Agreement — Cloud & Licensing',
    value: 28000000,
    currency: 'USD',
    region: 'Americas',
    status: 'active',
    startDate: '2023-01-01',
    endDate: '2025-12-31',
    renewalAlert: '6-month',
    category: 'Software & Licensing',
    offContractVariance: 0,
    coterm: 'con-002',
  },
  {
    id: 'con-002',
    supplier: 'Microsoft Corporation',
    supplierId: 'sup-001',
    title: 'Enterprise Agreement — Cloud & Licensing (EMEA)',
    value: 12000000,
    currency: 'USD',
    region: 'EMEA',
    status: 'active',
    startDate: '2023-04-01',
    endDate: '2025-09-30',
    renewalAlert: '3-month',
    category: 'Software & Licensing',
    offContractVariance: 4.2,
    coterm: 'con-001',
  },
  {
    id: 'con-003',
    supplier: 'Dell Technologies Inc',
    supplierId: 'sup-002',
    title: 'Hardware Supply Framework APAC',
    value: 9400000,
    currency: 'USD',
    region: 'APAC',
    status: 'active',
    startDate: '2024-01-01',
    endDate: '2026-06-30',
    renewalAlert: '12-month',
    category: 'IT Hardware',
    offContractVariance: 8.7,
    coterm: null,
  },
  {
    id: 'con-004',
    supplier: 'Cisco Systems Inc',
    supplierId: 'sup-003',
    title: 'Global Network Infrastructure Agreement',
    value: 16800000,
    currency: 'USD',
    region: 'Global',
    status: 'active',
    startDate: '2022-07-01',
    endDate: '2025-06-30',
    renewalAlert: '3-month',
    category: 'IT Hardware',
    offContractVariance: 2.1,
    coterm: null,
  },
  {
    id: 'con-005',
    supplier: 'Westcon-Comstor',
    supplierId: 'sup-008',
    title: 'Distribution Services EMEA',
    value: 6200000,
    currency: 'USD',
    region: 'EMEA',
    status: 'expiring',
    startDate: '2022-01-01',
    endDate: '2025-03-31',
    renewalAlert: 'expired',
    category: 'IT Services',
    offContractVariance: 18.3,
    coterm: null,
  },
]

// ─── Insight Cards ────────────────────────────────────────────────────────────

export const SEED_INSIGHTS: InsightCard[] = [
  {
    id: 'ins-001',
    severity: 'amber',
    title: 'Total spend up 11.2% vs prior period',
    finding: 'H2 acceleration driven primarily by IT Hardware (+18%) and Software (+9%)',
    link: '/insights/spend',
    linkLabel: 'Explore insight',
  },
  {
    id: 'ins-002',
    severity: 'red',
    title: 'IT Hardware up 18% — driven by ANZ',
    finding: 'ANZ region has $4.2M in uncontracted purchases across Dell and Cisco SKUs',
    link: '/insights/categories',
    linkLabel: 'View category',
  },
  {
    id: 'ins-003',
    severity: 'amber',
    title: 'APAC pricing 23% above EMEA on identical SKUs',
    finding: '62 line items show price variance on Cisco and Dell hardware vs EMEA contracts',
    link: '/insights/vendors',
    linkLabel: 'Investigate',
  },
]

// ─── Chat History ─────────────────────────────────────────────────────────────

export const SEED_CHAT_HISTORY: ChatHistoryItem[] = [
  { id: 'ch-001', title: 'Top vendors by spend globally', time: '2 hours ago', messages: 4 },
  { id: 'ch-002', title: 'IT category contract coverage', time: 'Yesterday', messages: 7 },
  { id: 'ch-003', title: 'Contracts expiring Q3 2025', time: 'Yesterday', messages: 3 },
  { id: 'ch-004', title: 'APAC vs EMEA vendor rate comparison', time: '2 days ago', messages: 6 },
  { id: 'ch-005', title: 'PO Spend vs Invoiced Spend analysis', time: '3 days ago', messages: 5 },
  { id: 'ch-006', title: 'Microsoft Azure spend last 18 months', time: '4 days ago', messages: 8 },
  { id: 'ch-007', title: 'Off-contract spend check', time: 'Last week', messages: 4 },
]

// ─── Notifications ────────────────────────────────────────────────────────────

export const SEED_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-001',
    title: 'Contract expiring soon',
    body: 'Cisco Global Network Infrastructure Agreement expires in 3 months',
    time: '1 hour ago',
    read: false,
    severity: 'red',
  },
  {
    id: 'notif-002',
    title: 'New insight available',
    body: 'APAC pricing variance detected across 62 line items',
    time: '3 hours ago',
    read: false,
    severity: 'amber',
  },
  {
    id: 'notif-003',
    title: 'Supplier review required',
    body: 'Ingram Micro EMEA is under review — action needed',
    time: 'Yesterday',
    read: false,
    severity: 'amber',
  },
]

// ─── Region Spend ─────────────────────────────────────────────────────────────

export const SEED_REGION_SPEND: RegionSpend[] = [
  { region: 'Americas', spend: 98400000, pct: 45.7 },
  { region: 'EMEA', spend: 67300000, pct: 31.3 },
  { region: 'APAC', spend: 38200000, pct: 17.7 },
  { region: 'Other', spend: 11400000, pct: 5.3 },
]

// ─── Mock Q&A Responses ───────────────────────────────────────────────────────

export const MOCK_ANSWER_TOP_VENDORS = `Based on your procurement data for the last 18 months, here are the **top vendors by total spend globally**:

The analysis covers $215.3M in total PO spend across 214 active suppliers. **Microsoft Corporation** leads at **$34.2M** [Spend¹], representing 15.9% of total spend — primarily driven by cloud and licensing consumption.

**IT Hardware distributors** account for 3 of the top 5 positions, highlighting concentration risk in the distribution layer. Notably, **Ingram Micro appears twice** (Inc and EMEA entities) with a combined spend of $25.6M — a consolidation opportunity worth exploring.

The top 5 suppliers together account for **$119.6M (55.6%)** of total spend, indicating significant supplier concentration.`

export const MOCK_ANSWER_OFF_CONTRACT = `Here is the off-contract spend analysis for the **{REGION}** region:

Off-contract purchasing represents a significant risk exposure. In **{REGION}**, we identified **$4.2M in uncontracted purchases** across the following categories:

- **Dell Technologies SKUs**: 38 line items totalling $2.8M with no corresponding contract coverage
- **Cisco hardware**: 24 line items totalling $1.4M purchased outside the Global Network Infrastructure Agreement

The **Westcon-Comstor Distribution Services EMEA** contract has an **18.3% off-contract variance** — the highest in the portfolio — and the contract has already expired as of March 2025. [Contract²]

**Recommended actions:**
1. Immediately review Westcon-Comstor relationship and either renew or migrate spend to an active contract
2. Bring Dell APAC purchases under the Hardware Supply Framework
3. Audit all Cisco purchases against con-004 contract scope`

export const MOCK_ANSWER_CONSOLIDATION = `**Vendor consolidation analysis** — identifying suppliers performing overlapping services:

Across your supplier master, I identified **3 consolidation opportunities** with estimated savings potential of **$2.1M–$3.8M**:

**1. IT Hardware Distribution (High Priority)**
Ingram Micro Inc (Americas, $16.4M) and Ingram Micro EMEA ($9.2M) are the same parent entity operating as separate vendor records. [Supplier³] Combined spend of $25.6M should be negotiated as a single global relationship. Estimated saving: **$1.2M–$1.8M**.

**2. IT Hardware OEMs via Distributors**
Dell Technologies, TD SYNNEX, and Ingram Micro all supply similar IT hardware SKUs. With Arrow Electronics also in the mix, you have **4 distributors** competing on overlapping SKUs. Rationalizing to 2 preferred distributors could yield **$0.6M–$1.2M**.

**3. IT Services Overlap**
Westcon-Comstor (IT Services, EMEA) and Ingram Micro EMEA both provide distribution services in the same region. This creates price dilution and contract management overhead.`

export const MOCK_ANSWER_JAVA_SERVICES = `**JAVA Services vendor analysis:**

Yes — we have vendor coverage for JAVA Services. Within the **IT Services** category (L1), the **Staff Augmentation** and **JAVA Services** L2 sub-categories have 3 active suppliers on the approved vendor list.

However, contract coverage for JAVA Services sits at **82%** overall — below the 90% target. The Global Unclassified bucket includes an estimated **$340K** in JAVA-related spend that has not been mapped to an approved supplier or contract.

**Recommendation:** Review the Global Unclassified bucket to identify JAVA spend and bring it under the IT Services framework.`
