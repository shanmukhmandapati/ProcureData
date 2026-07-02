"""
Spend Agent
Consults the Spend Lake (mock seed data) and returns spend-related facts.
"""
from __future__ import annotations

import asyncio
from app.data.seed import KPIS, SPEND_TREND, SPEND_TYPE_SPLIT, SUPPLIERS


async def get_spend_facts(question: str) -> dict:
    """
    Return spend facts relevant to the question.
    In a real implementation this would query a data warehouse.
    """
    await asyncio.sleep(0)  # yield to event loop

    q = question.lower()

    top_suppliers = sorted(SUPPLIERS, key=lambda s: s["spend"], reverse=True)[:5]

    facts = {
        "source": "Spend Lake",
        "total_spend": KPIS["total_spend"],
        "po_spend": KPIS["po_spend"],
        "invoiced_spend": KPIS["invoiced_spend"],
        "po_count": KPIS["po_count"],
        "period": KPIS["period"],
        "top_suppliers_by_spend": [
            {"name": s["name"], "spend": s["spend"], "po_count": s["po_count"]}
            for s in top_suppliers
        ],
        "spend_trend_summary": {
            "latest_month": SPEND_TREND[-1],
            "prior_month": SPEND_TREND[-2],
        },
        "type_split": SPEND_TYPE_SPLIT,
        "records_consulted": 47,
    }

    # Enrich with off-contract relevant data if keyword detected
    if any(kw in q for kw in ["off contract", "off-contract", "buying off"]):
        facts["off_contract_spend"] = 8900000
        facts["off_contract_pct"] = 4.8
        facts["off_contract_highlights"] = [
            {"supplier": "Dell Technologies APAC", "amount": 817000, "variance_pct": 8.7},
            {"supplier": "Cisco ANZ", "amount": 4200000, "contract_status": "no coverage"},
            {"supplier": "Westcon-Comstor EMEA", "amount": 1400000, "contract_status": "expired"},
        ]

    return facts
