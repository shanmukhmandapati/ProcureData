# ProcureData — API Reference

Backend API for the ProcureData procurement intelligence platform.
This document lists every endpoint your team can integrate against.

## Base URL

| Environment | URL |
|-------------|-----|
| Local (dev) | `http://localhost:8000` |

- **CORS** is pre-configured for `http://localhost:3000` and `http://localhost:5173`.
- Interactive docs: **Swagger UI** at `/docs`, **ReDoc** at `/redoc`.
- Machine-readable spec: `/openapi.json` (usable for client codegen / Postman import).
- All response shapes are the Pydantic models in `backend/app/models/schemas.py`.

> **Note:** Data is served from in-memory seed data. Corrections via `POST /api/ask`
> and the review queue persist only for the running server's lifetime.

---

## Endpoints

| # | Method | Path | Purpose |
|---|--------|------|---------|
| 1 | GET | `/api/health` | Liveness probe |
| 2 | POST | `/api/ask` | **SSE-streaming** Q&A |
| 3 | GET | `/api/audit/{answer_id}` | Execution trace for a prior answer |
| 4 | GET | `/api/command-centre/kpis` | Headline dashboard KPIs |
| 5 | GET | `/api/insights/proactive` | Proactive AI insights |
| 6 | GET | `/api/spend/trend` | Monthly spend trend |
| 7 | GET | `/api/spend/type-split` | Spend broken down by type |
| 8 | GET | `/api/vendors` | Filtered supplier list |
| 9 | GET | `/api/vendors/{vendor_id}` | Single supplier + child suppliers |
| 10 | GET | `/api/categories` | Spend categories (L1/L2 hierarchy) |
| 11 | GET | `/api/contracts` | Filtered contract list |
| 12 | GET | `/api/contracts/expiries` | Contracts sorted by expiry |
| 13 | GET | `/api/review-queue` | HITL review queue items |
| 14 | POST | `/api/review-queue/{item_id}/correct` | Submit a human correction |

---

### 1. `GET /api/health`
Liveness probe.

**Response**
```json
{ "status": "ok", "version": "1.0.0" }
```

---

### 2. `POST /api/ask`
Streaming procurement Q&A. **Returns Server-Sent Events (SSE), not JSON** — consume
with an `EventSource` / SSE client, not `fetch().json()`.

**Request body**
```json
{
  "question": "string",
  "session_id": "default-session",
  "role": "global_category_lead"
}
```
- `question` — **required**.
- `session_id` — optional, defaults to `"default-session"`.
- `role` — optional, defaults to `"global_category_lead"`. Controls which
  commercial / contract-value / vendor-risk data is returned. One of:
  `global_category_lead`, `regional_procurement_lead`, `business_requester`,
  `ai_ops_reviewer`, `admin`.

**Stream events** — each event has an `event` name and a JSON `data` payload:

| event | meaning |
|-------|---------|
| `progress` | Pipeline stage update (understanding → planning → consulting → synthesising) |
| `clarify` | Model needs clarification before answering |
| `answer` | Answer content (may stream incrementally) |
| `done` | Terminal event; payload includes `answer_id` (use it for `/api/audit`) |

---

### 3. `GET /api/audit/{answer_id}`
Returns the execution trace for an answer produced by `/api/ask`.

**Path params:** `answer_id` — the id from the `done` event.

---

### 4. `GET /api/command-centre/kpis`
Headline KPIs for the command-centre dashboard (total spend, PO spend, invoiced
spend, PO count, PO lines, active suppliers), plus `period` and `freshness`.

---

### 5. `GET /api/insights/proactive`
Proactive, AI-generated insights.

---

### 6. `GET /api/spend/trend`
Monthly spend trend.

**Query params**
- `window` — `12m` (default) or `18m`.

---

### 7. `GET /api/spend/type-split`
Spend breakdown by type (Own Use / Resale / Intercompany / Unknown).

---

### 8. `GET /api/vendors`
Filtered list of suppliers / vendors.

**Query params** (all optional)
- `search` — matches name or category.
- `region`
- `risk`
- `status`

---

### 9. `GET /api/vendors/{vendor_id}`
Single supplier with its child suppliers resolved.
Returns **404** if the vendor id is not found.

---

### 10. `GET /api/categories`
All spend categories with L1/L2 hierarchy, spend, coverage and trend.

---

### 11. `GET /api/contracts`
Contracts filtered by optional `status` and/or `region` query params.

---

### 12. `GET /api/contracts/expiries`
All contracts sorted by end date (soonest first; expired appear first), each
enriched with `days_until_expiry` calculated from today.

---

### 13. `GET /api/review-queue`
All items in the human-in-the-loop (HITL) review queue.

---

### 14. `POST /api/review-queue/{item_id}/correct`
Submit a human correction for a review-queue item. Sets its status to
`reviewed` and records the correction. Returns **404** if the item is not found.

**Request body**
```json
{
  "correction": "string",
  "reviewer": "string"
}
```

---

## Running the backend

```bash
cd backend
python run.py          # or: uvicorn app.main:app --reload
```

Server starts on `http://0.0.0.0:8000`.
