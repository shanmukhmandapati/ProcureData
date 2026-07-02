"""
ProcureData — Seed / Mock Data
All in-memory data used by the API.  No external services required.
"""
from __future__ import annotations

# ---------------------------------------------------------------------------
# KPIs
# ---------------------------------------------------------------------------

KPIS = {
    "total_spend": 215300000,
    "po_spend": 187400000,
    "invoiced_spend": 163800000,
    "po_count": 4821,
    "po_count_vs_prior": 312,
    "po_lines": 18406,
    "supplier_count": 214,
    "supplier_new": 18,
    "period": "FY2025 YTD",
    "freshness": "2025-01-01T00:00:00Z",
}

# ---------------------------------------------------------------------------
# Monthly spend trend (12 data points)
# ---------------------------------------------------------------------------

SPEND_TREND = [
    {"month": "Jan", "po_spend": 14200000, "invoiced_spend": 12100000},
    {"month": "Feb", "po_spend": 13800000, "invoiced_spend": 11900000},
    {"month": "Mar", "po_spend": 15600000, "invoiced_spend": 13400000},
    {"month": "Apr", "po_spend": 14900000, "invoiced_spend": 13000000},
    {"month": "May", "po_spend": 15100000, "invoiced_spend": 13200000},
    {"month": "Jun", "po_spend": 16400000, "invoiced_spend": 14800000},
    {"month": "Jul", "po_spend": 15800000, "invoiced_spend": 13900000},
    {"month": "Aug", "po_spend": 16200000, "invoiced_spend": 14500000},
    {"month": "Sep", "po_spend": 17100000, "invoiced_spend": 15300000},
    {"month": "Oct", "po_spend": 18300000, "invoiced_spend": 16400000},
    {"month": "Nov", "po_spend": 19800000, "invoiced_spend": 17900000},
    {"month": "Dec", "po_spend": 22400000, "invoiced_spend": 20100000},
]

# ---------------------------------------------------------------------------
# Spend type split
# ---------------------------------------------------------------------------

SPEND_TYPE_SPLIT = [
    {"name": "Own Use",      "value": 58, "amount": 124874000},
    {"name": "Resale",       "value": 22, "amount": 47366000},
    {"name": "Intercompany", "value": 13, "amount": 27989000},
    {"name": "Unknown",      "value": 7,  "amount": 15071000},
]

# ---------------------------------------------------------------------------
# Suppliers
# ---------------------------------------------------------------------------

SUPPLIERS = [
    {
        "id": "sup-001",
        "name": "Microsoft Corporation",
        "parent_id": None,
        "spend": 34200000,
        "po_count": 412,
        "category": "Software & Licensing",
        "region": "Americas",
        "status": "approved",
        "risk": "low",
        "esg": "green",
        "contract_count": 3,
        "duplicate_flag": False,
        "country": "US",
        "duns": "DUNS-081442175",
        "tax_id": "91-1144442",
        "consolidation_candidates": [],
        "approved_distributor": True,
    },
    {
        "id": "sup-002",
        "name": "Dell Technologies Inc",
        "parent_id": None,
        "spend": 28700000,
        "po_count": 387,
        "category": "IT Hardware",
        "region": "Americas",
        "status": "approved",
        "risk": "low",
        "esg": "amber",
        "contract_count": 2,
        "duplicate_flag": False,
        "country": "US",
        "duns": "DUNS-098741234",
        "tax_id": "74-2259088",
        "consolidation_candidates": [],
        "approved_distributor": True,
    },
    {
        "id": "sup-003",
        "name": "Cisco Systems Inc",
        "parent_id": None,
        "spend": 21300000,
        "po_count": 298,
        "category": "IT Hardware",
        "region": "Americas",
        "status": "approved",
        "risk": "low",
        "esg": "green",
        "contract_count": 2,
        "duplicate_flag": False,
        "country": "US",
        "duns": "DUNS-071382534",
        "tax_id": "77-0059951",
        "consolidation_candidates": [],
        "approved_distributor": True,
    },
    {
        "id": "sup-004",
        "name": "TD SYNNEX Corporation",
        "parent_id": None,
        "spend": 18900000,
        "po_count": 521,
        "category": "IT Hardware",
        "region": "Americas",
        "status": "approved",
        "risk": "medium",
        "esg": "amber",
        "contract_count": 1,
        "duplicate_flag": False,
        "country": "US",
        "duns": "DUNS-034812956",
        "tax_id": "72-1188420",
        "consolidation_candidates": [],
        "approved_distributor": True,
    },
    {
        "id": "sup-005",
        "name": "Ingram Micro Inc",
        "parent_id": None,
        "spend": 16400000,
        "po_count": 478,
        "category": "IT Hardware",
        "region": "Americas",
        "status": "approved",
        "risk": "medium",
        "esg": "amber",
        "contract_count": 1,
        "duplicate_flag": True,
        "country": "US",
        "duns": "DUNS-061284539",
        "tax_id": "62-1742022",
        "consolidation_candidates": ["sup-006"],
        "approved_distributor": True,
    },
    {
        "id": "sup-006",
        "name": "Ingram Micro EMEA",
        "parent_id": "sup-005",
        "spend": 9200000,
        "po_count": 213,
        "category": "IT Hardware",
        "region": "EMEA",
        "status": "under-review",
        "risk": "medium",
        "esg": "amber",
        "contract_count": 0,
        "duplicate_flag": True,
        "country": "NL",
        "duns": "DUNS-072913847",
        "tax_id": "NL-8291034B01",
        "consolidation_candidates": ["sup-005"],
        "approved_distributor": False,
    },
    {
        "id": "sup-007",
        "name": "Arrow Electronics",
        "parent_id": None,
        "spend": 12800000,
        "po_count": 189,
        "category": "IT Hardware",
        "region": "Americas",
        "status": "approved",
        "risk": "low",
        "esg": "green",
        "contract_count": 2,
        "duplicate_flag": False,
        "country": "US",
        "duns": "DUNS-021938475",
        "tax_id": "11-1508251",
        "consolidation_candidates": [],
        "approved_distributor": True,
    },
    {
        "id": "sup-008",
        "name": "Westcon-Comstor",
        "parent_id": None,
        "spend": 9100000,
        "po_count": 156,
        "category": "IT Services",
        "region": "EMEA",
        "status": "approved",
        "risk": "medium",
        "esg": "red",
        "contract_count": 1,
        "duplicate_flag": False,
        "country": "UK",
        "duns": "DUNS-098172345",
        "tax_id": "GB-834729012",
        "consolidation_candidates": [],
        "approved_distributor": False,
    },
]

# ---------------------------------------------------------------------------
# Categories
# ---------------------------------------------------------------------------

CATEGORIES = [
    {
        "id": "cat-001",
        "l1": "IT Hardware",
        "l2s": ["Servers", "Networking Equipment", "Storage", "End-user Devices", "Peripherals"],
        "spend": 58400000,
        "coverage_pct": 94,
        "trend": 18.0,
    },
    {
        "id": "cat-002",
        "l1": "Software & Licensing",
        "l2s": ["Cloud SaaS", "On-premise Licenses", "Open Source Support", "Security Software"],
        "spend": 42100000,
        "coverage_pct": 89,
        "trend": 9.2,
    },
    {
        "id": "cat-003",
        "l1": "IT Services",
        "l2s": ["Managed Services", "Professional Services", "Staff Augmentation", "JAVA Services", "Cloud Operations"],
        "spend": 36800000,
        "coverage_pct": 82,
        "trend": 4.1,
    },
    {
        "id": "cat-004",
        "l1": "Professional Services",
        "l2s": ["Consulting", "Legal", "Audit & Compliance", "Training"],
        "spend": 22300000,
        "coverage_pct": 77,
        "trend": -2.3,
    },
    {
        "id": "cat-005",
        "l1": "Facilities",
        "l2s": ["Office Leases", "Utilities", "Security Services", "Cleaning"],
        "spend": 18700000,
        "coverage_pct": 91,
        "trend": 1.4,
    },
    {
        "id": "cat-006",
        "l1": "Logistics & Supply Chain",
        "l2s": ["Freight", "Last Mile", "Warehousing", "Customs"],
        "spend": 14200000,
        "coverage_pct": 88,
        "trend": -0.8,
    },
    {
        "id": "cat-007",
        "l1": "Global Unclassified",
        "l2s": ["Pending Classification", "Cross-entity", "Intercompany Recharges"],
        "spend": 8900000,
        "coverage_pct": 31,
        "trend": 0.0,
    },
    {
        "id": "cat-008",
        "l1": "Marketing & Events",
        "l2s": ["Digital Advertising", "Events", "Creative Services"],
        "spend": 6400000,
        "coverage_pct": 85,
        "trend": 3.7,
    },
    {
        "id": "cat-009",
        "l1": "HR & Workforce",
        "l2s": ["Recruitment", "Benefits Admin", "Payroll Services"],
        "spend": 5100000,
        "coverage_pct": 79,
        "trend": 1.2,
    },
    {
        "id": "cat-010",
        "l1": "Finance & Admin",
        "l2s": ["Banking Services", "Insurance", "Tax Advisory"],
        "spend": 3400000,
        "coverage_pct": 88,
        "trend": -1.1,
    },
]

# ---------------------------------------------------------------------------
# Contracts
# ---------------------------------------------------------------------------

CONTRACTS = [
    {
        "id": "con-001",
        "supplier": "Microsoft Corporation",
        "supplier_id": "sup-001",
        "title": "Enterprise Agreement — Cloud & Licensing",
        "value": 28000000,
        "currency": "USD",
        "region": "Americas",
        "status": "active",
        "start_date": "2023-01-01",
        "end_date": "2025-12-31",
        "renewal_alert": "6-month",
        "category": "Software & Licensing",
        "off_contract_variance": 0.0,
        "coterm_id": "con-002",
        "auto_renew": True,
        "owner": "Sarah Chen",
    },
    {
        "id": "con-002",
        "supplier": "Microsoft Corporation",
        "supplier_id": "sup-001",
        "title": "Enterprise Agreement — Cloud & Licensing (EMEA)",
        "value": 12000000,
        "currency": "USD",
        "region": "EMEA",
        "status": "active",
        "start_date": "2023-04-01",
        "end_date": "2025-09-30",
        "renewal_alert": "3-month",
        "category": "Software & Licensing",
        "off_contract_variance": 4.2,
        "coterm_id": "con-001",
        "auto_renew": False,
        "owner": "James Whitfield",
    },
    {
        "id": "con-003",
        "supplier": "Dell Technologies Inc",
        "supplier_id": "sup-002",
        "title": "Hardware Supply Framework APAC",
        "value": 9400000,
        "currency": "USD",
        "region": "APAC",
        "status": "active",
        "start_date": "2024-01-01",
        "end_date": "2026-06-30",
        "renewal_alert": "12-month",
        "category": "IT Hardware",
        "off_contract_variance": 8.7,
        "coterm_id": None,
        "auto_renew": False,
        "owner": "Yuki Tanaka",
    },
    {
        "id": "con-004",
        "supplier": "Cisco Systems Inc",
        "supplier_id": "sup-003",
        "title": "Global Network Infrastructure Agreement",
        "value": 16800000,
        "currency": "USD",
        "region": "Global",
        "status": "active",
        "start_date": "2022-07-01",
        "end_date": "2025-06-30",
        "renewal_alert": "3-month",
        "category": "IT Hardware",
        "off_contract_variance": 2.1,
        "coterm_id": None,
        "auto_renew": True,
        "owner": "Marcus Thompson",
    },
    {
        "id": "con-005",
        "supplier": "Westcon-Comstor",
        "supplier_id": "sup-008",
        "title": "Distribution Services EMEA",
        "value": 6200000,
        "currency": "USD",
        "region": "EMEA",
        "status": "expiring",
        "start_date": "2022-01-01",
        "end_date": "2025-03-31",
        "renewal_alert": "expired",
        "category": "IT Services",
        "off_contract_variance": 18.3,
        "coterm_id": None,
        "auto_renew": False,
        "owner": "Elena Kovacs",
    },
]

# ---------------------------------------------------------------------------
# Proactive insights
# ---------------------------------------------------------------------------

INSIGHTS = [
    {
        "id": "ins-001",
        "severity": "amber",
        "title": "Total spend up 11.2% vs prior period",
        "finding": "H2 acceleration driven primarily by IT Hardware (+18%) and Software (+9%)",
        "link": "/insights/spend",
        "link_label": "Explore insight",
        "created_at": "2025-01-01T09:47:00Z",
    },
    {
        "id": "ins-002",
        "severity": "red",
        "title": "IT Hardware up 18% — driven by ANZ",
        "finding": "ANZ region has $4.2M in uncontracted purchases across Dell and Cisco SKUs",
        "link": "/insights/categories",
        "link_label": "View category",
        "created_at": "2025-01-01T09:47:00Z",
    },
    {
        "id": "ins-003",
        "severity": "amber",
        "title": "APAC pricing 23% above EMEA on identical SKUs",
        "finding": "62 line items show price variance on Cisco and Dell hardware vs EMEA contracts",
        "link": "/insights/vendors",
        "link_label": "Investigate",
        "created_at": "2025-01-01T09:47:00Z",
    },
]

# ---------------------------------------------------------------------------
# Mock Q&A responses (for agent orchestrator — keyword-routed)
# ---------------------------------------------------------------------------

QA_RESPONSES: dict[str, dict] = {
    "top_vendors": {
        "answer_text": (
            "Based on our spend data for the last 18 months, here are your **top suppliers by committed PO value**:\n\n"
            "**1. Microsoft Corporation** — $34.2M [Spend¹] across 412 purchase orders, primarily Software & Licensing "
            "(Cloud SaaS, Enterprise Agreements). Approved distributor status. ✓\n\n"
            "**2. Dell Technologies Inc** — $28.7M [Spend¹] across 387 POs, IT Hardware category. Note: APAC pricing "
            "is running **8.7% above contract rates** [Contract²] — this warrants investigation.\n\n"
            "**3. Cisco Systems Inc** — $21.3M [Spend¹] across 298 POs. Global Network Infrastructure Agreement "
            "expires June 2025 [Contract²] — renewal planning should begin now.\n\n"
            "**4. TD SYNNEX Corporation** — $18.9M [Spend¹] across 521 POs. High PO frequency suggests potential "
            "for consolidation and volume leverage.\n\n"
            "**5. Ingram Micro Inc** — $16.4M [Spend¹] across 478 POs. ⚠️ Duplicate entity detected: Ingram Micro "
            "EMEA (sup-006) is purchasing separately [Supplier³] — consolidating to parent entity could unlock "
            "$2-3M in additional volume discounts.\n\n"
            "**Total top-5 spend: $119.5M** — representing 55.5% of your $215.3M total committed spend."
        ),
        "confidence": "high",
        "sources": ["Spend Lake", "Contract Intelligence", "Supplier Master"],
        "viz_type": "bar-list",
        "viz_data": [
            {"name": "Microsoft",       "value": 34200000, "color": "#0072CE"},
            {"name": "Dell Technologies","value": 28700000, "color": "#0072CE"},
            {"name": "Cisco Systems",   "value": 21300000, "color": "#0072CE"},
            {"name": "TD SYNNEX",       "value": 18900000, "color": "#0072CE"},
            {"name": "Ingram Micro",    "value": 16400000, "color": "#F59E0B"},
        ],
    },
    "off_contract": {
        "needs_clarification": True,
        "clarify_question": "Which region should I focus on?",
        "clarify_options": ["EMEA", "APAC", "Americas", "Global"],
        "answer_text": (
            "Here's the **off-contract spend analysis** for {region}:\n\n"
            "**Off-contract spend detected: $8.9M** [Spend¹] — representing **4.8% of total committed PO value**.\n\n"
            "**Top off-contract items by value:**\n"
            "- Dell Technologies APAC: **$817K** above contract rates (+8.7%) [Contract²]\n"
            "- Cisco hardware (ANZ): **$4.2M** with no active contract coverage [Contract²]\n"
            "- Westcon-Comstor EMEA: Contract expired March 2025 — **$1.4M** in post-expiry purchases "
            "[Contract²][Spend¹]\n\n"
            "**Recommendations:**\n"
            "1. Prioritise Cisco ANZ — largest single off-contract exposure\n"
            "2. Initiate Westcon-Comstor contract renewal immediately (expired)\n"
            "3. Review Dell APAC pricing vs contract schedules"
        ),
        "confidence": "high",
        "sources": ["Spend Lake", "Contract Intelligence"],
        "viz_type": None,
        "viz_data": [],
    },
    "consolidation": {
        "answer_text": (
            "I've identified **3 consolidation opportunities** based on supplier capability overlap "
            "[Supplier³][Spend¹]:\n\n"
            "**1. Ingram Micro / Ingram Micro EMEA** — Same parent, operating as separate entities\n"
            "- Combined spend: $25.6M across 691 POs\n"
            "- Potential saving: $2.4–3.1M (9-12%) through consolidated pricing\n"
            "- Action: Merge to single canonical supplier record\n\n"
            "**2. IT Hardware Distributors (TD SYNNEX, Arrow, Ingram Micro)** — All distributing overlapping "
            "Cisco and Dell SKUs\n"
            "- Combined spend: $47.1M\n"
            "- 40% SKU overlap detected [Spend¹]\n"
            "- Potential saving: $4.7M through preferred-distributor rationalisation\n\n"
            "**3. IT Services Providers** — 3 vendors providing JAVA/professional services with overlapping "
            "statements of work\n"
            "- Recommend market engagement to test consolidation potential"
        ),
        "confidence": "medium",
        "sources": ["Supplier Master", "Spend Lake"],
        "viz_type": None,
        "viz_data": [],
    },
    "java_services": {
        "answer_text": (
            "Yes — we have **active engagements with JAVA/Java services providers** [Supplier³][Spend¹]:\n\n"
            "Under the **IT Services → Staff Augmentation** and **JAVA Services** L2 categories:\n\n"
            "- **Vendor A (IT Services category)** — $4.2M spend, 47 POs, APAC region\n"
            "- **Vendor B (Managed Services)** — $2.1M spend, 23 POs, EMEA\n\n"
            "However, **classification coverage for IT Services is 82%** [Spend¹] — meaning 18% of IT Services "
            "spend ($6.6M) is unclassified. There may be additional JAVA services spend in that bucket.\n\n"
            "**Recommendation:** Review the 18% unclassified IT Services spend to confirm full picture. "
            "I can initiate a classification review if needed."
        ),
        "confidence": "medium",
        "sources": ["Spend Lake", "Supplier Master"],
        "viz_type": None,
        "viz_data": [],
    },
}

# ---------------------------------------------------------------------------
# Review queue (HITL)
# ---------------------------------------------------------------------------

REVIEW_QUEUE: list[dict] = [
    {
        "id": "rq-001",
        "type": "classification",
        "description": "PO line: 'Technical consulting services Global'",
        "suggested_l1": "IT Services",
        "suggested_l2": "Professional Services",
        "confidence": 0.61,
        "status": "pending",
    },
    {
        "id": "rq-002",
        "type": "supplier_match",
        "description": "Supplier 'Ingram Micro BV' vs 'Ingram Micro EMEA'",
        "suggested_l1": None,
        "suggested_l2": None,
        "confidence": 0.73,
        "status": "pending",
    },
    {
        "id": "rq-003",
        "type": "contract_extraction",
        "description": "Contract 'Dell APAC MSA' — payment terms unclear",
        "suggested_l1": None,
        "suggested_l2": None,
        "confidence": 0.54,
        "status": "pending",
    },
    {
        "id": "rq-004",
        "type": "classification",
        "description": "Invoice line: 'Cloud compute usage ANZ Q4'",
        "suggested_l1": "Software & Licensing",
        "suggested_l2": "Cloud SaaS",
        "confidence": 0.68,
        "status": "reviewed",
    },
]
