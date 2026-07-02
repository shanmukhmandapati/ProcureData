"""
Supplier Agent
Consults Supplier Master data and returns supplier-related facts.
"""
from __future__ import annotations

import asyncio
from app.data.seed import SUPPLIERS


async def get_supplier_facts(question: str) -> dict:
    """
    Return supplier master facts relevant to the question.
    """
    await asyncio.sleep(0)

    q = question.lower()

    duplicates = [s for s in SUPPLIERS if s["duplicate_flag"]]
    under_review = [s for s in SUPPLIERS if s["status"] == "under-review"]
    high_risk = [s for s in SUPPLIERS if s["risk"] == "high"]
    medium_risk = [s for s in SUPPLIERS if s["risk"] == "medium"]

    facts: dict = {
        "source": "Supplier Master",
        "total_suppliers": len(SUPPLIERS),
        "approved": sum(1 for s in SUPPLIERS if s["status"] == "approved"),
        "under_review": len(under_review),
        "duplicate_flags": len(duplicates),
        "duplicate_pairs": [
            {
                "parent": next((s["name"] for s in SUPPLIERS if s["id"] == d["parent_id"]), d["name"]),
                "child": d["name"],
                "combined_spend": (
                    d["spend"]
                    + sum(
                        s["spend"]
                        for s in SUPPLIERS
                        if s["id"] in d["consolidation_candidates"]
                    )
                ),
            }
            for d in duplicates
            if d["parent_id"] is not None
        ],
        "risk_summary": {
            "high": len(high_risk),
            "medium": len(medium_risk),
            "low": sum(1 for s in SUPPLIERS if s["risk"] == "low"),
        },
        "esg_summary": {
            "green": sum(1 for s in SUPPLIERS if s["esg"] == "green"),
            "amber": sum(1 for s in SUPPLIERS if s["esg"] == "amber"),
            "red": sum(1 for s in SUPPLIERS if s["esg"] == "red"),
        },
        "records_consulted": len(SUPPLIERS),
    }

    # Consolidation-specific enrichment
    if any(kw in q for kw in ["consolidat", "same thing", "overlap"]):
        facts["consolidation_opportunities"] = [
            {
                "group": "Ingram Micro / Ingram Micro EMEA",
                "suppliers": ["sup-005", "sup-006"],
                "combined_spend": 25600000,
                "potential_saving_low": 2400000,
                "potential_saving_high": 3100000,
            },
            {
                "group": "IT Hardware Distributors",
                "suppliers": ["sup-004", "sup-007", "sup-005"],
                "combined_spend": 47100000,
                "sku_overlap_pct": 40,
                "potential_saving": 4700000,
            },
        ]

    return facts
