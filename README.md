# ProcureData — Enterprise Procurement Intelligence Platform

Lets procurement and business users ask plain-English questions about spend, suppliers, and contracts and get trusted, role-aware answers in seconds — plus a live command-centre dashboard of proactive insights.

---

## Architecture

```
procuredata/
├── frontend/          React 18 + TypeScript + Vite + Tailwind
└── backend/           FastAPI + Python 3.11+, fully mocked (no cloud creds needed)
```

```
Browser
  └── React SPA (port 3000)
        ├── Ask Lab      → POST /api/ask (SSE stream)
        └── Insights Lab → GET /api/command-centre/kpis, /api/spend/*, /api/vendors/*, etc.

FastAPI (port 8000)
  ├── Routers  → thin HTTP layer, validates input, delegates to agents
  ├── Agents   → orchestrator + spend/invoice/supplier/contract specialists
  └── Seed     → in-memory mock data (swap for real Fabric/Foundry services)
```

### Frontend layers

| Layer | Path | Purpose |
|---|---|---|
| Design tokens | `src/index.css` | CSS variables for all brand colours, dark mode overrides |
| Types | `src/lib/types.ts` | All TypeScript interfaces |
| Seed data | `src/lib/seed-data.ts` | Mirror of backend mock data; used as fallback |
| API client | `src/lib/api.ts` | fetch wrappers; auto-falls back to seed data if backend is down |
| Hooks | `src/hooks/` | `useAsk` (SSE + mock streaming), `useInsights` (TanStack Query), `useTheme` |
| Layout | `src/components/layout/` | AppShell, TopBar, Ask/Insights rails |
| Shared | `src/components/shared/` | KPITile, InsightCard, ConfidencePill, SourceExpander, CommandPalette |
| Ask Lab | `src/components/ask-lab/` | QueryComposer, ChatLog, AnswerCard, ClarifyCard, AgentProgress, InlineViz |
| Insights Lab | `src/components/insights-lab/` | CommandCentre, SpendAnalytics, VendorIntelligence, CategoryIntelligence, ContractLifecycle |

### Backend layers

| Layer | Path | Purpose |
|---|---|---|
| Routers | `app/routers/` | HTTP endpoints, Pydantic validation |
| Orchestrator | `app/agents/orchestrator.py` | SSE streaming pipeline: intake → clarify → plan → agents → synthesise |
| Agents | `app/agents/` | Spend, Invoice, Supplier, Contract specialists |
| Seed data | `app/data/seed.py` | All mock data; swap for real DB queries here |
| Config | `app/config.py` | Settings, role permissions, timing delays |
| Schemas | `app/models/schemas.py` | Pydantic models for all request/response shapes |

---

## Running locally

### Prerequisites
- Node.js 18+
- Python 3.11+

### Frontend
```bash
cd frontend
npm install
npm run dev          # http://localhost:3000
```

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python run.py                  # http://localhost:8000
# API docs at http://localhost:8000/docs
```

The frontend works fully from seed data alone — no backend required for demos. When the backend is running, live API calls take precedence automatically.

---

## API surface

```
POST /api/ask                         SSE stream: progress | clarify | answer | done
GET  /api/insights/proactive          InsightCard[]
GET  /api/command-centre/kpis         KPI[] + period + freshness
GET  /api/spend/trend?window=12m|18m  Monthly PO + invoiced series
GET  /api/spend/type-split            Donut segments
GET  /api/vendors                     Filterable supplier list
GET  /api/vendors/:id                 Supplier 360 + children
GET  /api/categories                  Taxonomy nodes
GET  /api/contracts                   Filterable contract register
GET  /api/contracts/expiries          Sorted by soonest expiry
POST /api/review-queue/:id/correct    HITL correction
GET  /api/audit/:answerId             Full execution trace
GET  /api/health                      {"status": "ok"}
```

---

## Feature checklist

### Ask Lab
- [x] Composer with sparkle icon, mic, send, auto-resize, Enter/Shift+Enter
- [x] 5 "Try asking" suggestion chips
- [x] "Insights you should look at" cards on empty state
- [x] Agent progress stepper (Understanding → Planning → Consulting → Synthesising)
- [x] Clarification gate — "off contract" query asks for region before answering
- [x] Character-by-character streaming with blinking cursor
- [x] Inline citations as superscript chips `[Spend¹]`
- [x] Confidence pill (High / Medium / Low, colour-coded)
- [x] Freshness stamp ("Data as of Jan 2025")
- [x] Sources expander accordion (Spend Lake / Supplier Master / Contract Intelligence)
- [x] Inline viz: bar-list, table, sparkline
- [x] Action row: Copy, Export CSV, Open in Insights Lab, 👍 👎
- [x] Role-based redaction (business_requester sees `[Restricted]` on commercial values)
- [x] Chat history in left rail (Today / Yesterday / Earlier)
- [x] ⌘K command palette

### Insights Lab
- [x] Command Centre: 6 KPI tiles, 3 insight cards, dual-area trend chart, spend-type donut
- [x] Spend Analytics: period toggle (12/18/24m), category table, region bar, off-contract flags
- [x] Vendor Intelligence: searchable/sortable table + slide-in detail panel with ESG/risk chips
- [x] Category Intelligence: taxonomy accordion (L1/L2), coverage bars, Global Unclassified bucket
- [x] Contract Lifecycle: register table, expiry/renewal alerts, co-term links, off-contract variance

### Design & UX
- [x] Light + dark themes (persisted in localStorage)
- [x] All 13 CSS design tokens
- [x] tabular-nums on all monetary values
- [x] 12px card radius, soft elevation shadows, hover lift
- [x] 150-200ms transitions, `prefers-reduced-motion` respected
- [x] WCAG 2.1 AA focus rings, ARIA labels on chat log
- [x] Responsive: rails collapse at <1024px

---

## Swapping mocks for real services

All mock data lives in one place per layer:

**Frontend:** `src/lib/seed-data.ts` → replace exports with real API calls in `src/lib/api.ts`

**Backend:** `app/data/seed.py` → replace dicts with async DB queries. Target mapping:

| Mock data | Real target |
|---|---|
| `SUPPLIERS` | Azure AI Search index over Supplier Master |
| `CONTRACTS` | Azure AI Search + Cosmos DB contract store |
| `SPEND_TREND` | Microsoft Fabric Lakehouse (Fact_PurchaseOrder) |
| `QA_RESPONSES` | Azure AI Foundry agent calls with real GPT-4o |
| Role permissions | Entra ID group membership via MSAL |
| SSE streaming | Azure AI Foundry streaming responses |

The `app/agents/orchestrator.py` `run_pipeline()` function is the only place that needs updating — the router layer and SSE wire format stay the same.

---

## Roles

| Role | Commercial values | Contract values | Vendor risk | Export |
|---|---|---|---|---|
| Global Category Lead | ✓ | ✓ | ✓ | ✓ |
| Regional Procurement Lead | ✓ | — | ✓ | ✓ |
| Business Requester | — | — | — | — |
| AI Ops Reviewer | ✓ | ✓ | ✓ | ✓ |
| Admin | ✓ | ✓ | ✓ | ✓ |

Role is passed as `role` in the `POST /api/ask` request body. The backend enforces redaction server-side — never trust the client.
