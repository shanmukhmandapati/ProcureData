"""
Contract Agent
Consults Contract Intelligence data and returns contract-related facts.
"""
from __future__ import annotations

import asyncio
from datetime import date
from app.data.seed import CONTRACTS


def _days_until(end_date_str: str) -> int:
    """Return days from today until the given ISO date string."""
    today = date.today()
    end = date.fromisoformat(end_date_str)
    return (end - today).days


async def get_contract_facts(question: str) -> dict:
    """
    Return contract intelligence facts relevant to the question.
    """
    await asyncio.sleep(0)

    q = question.lower()

    expiring_soon = [
        {**c, "days_until_expiry": _days_until(c["end_date"])}
        for c in CONTRACTS
        if _days_until(c["end_date"]) <= 180
    ]
    expired = [c for c in CONTRACTS if _days_until(c["end_date"]) < 0]
    high_variance = [c for c in CONTRACTS if c["off_contract_variance"] > 5.0]

    facts: dict = {
        "source": "Contract Intelligence",
        "total_contracts": len(CONTRACTS),
        "active": sum(1 for c in CONTRACTS if c["status"] == "active"),
        "expiring": sum(1 for c in CONTRACTS if c["status"] == "expiring"),
        "expired_count": len(expired),
        "expiring_soon_180d": expiring_soon,
        "high_off_contract_variance": [
            {"id": c["id"], "supplier": c["supplier"], "variance_pct": c["off_contract_variance"]}
            for c in high_variance
        ],
        "total_contract_value": sum(c["value"] for c in CONTRACTS),
        "records_consulted": len(CONTRACTS),
    }

    # Off-contract enrichment
    if any(kw in q for kw in ["off contract", "off-contract", "buying off", "variance"]):
        facts["off_contract_contracts"] = [
            {
                "id": c["id"],
                "supplier": c["supplier"],
                "title": c["title"],
                "variance_pct": c["off_contract_variance"],
                "region": c["region"],
            }
            for c in CONTRACTS
            if c["off_contract_variance"] > 0
        ]

    return facts
