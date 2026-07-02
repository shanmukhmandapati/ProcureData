"""
Invoice Agent
Consults invoice / AP data and returns invoice-related facts.
"""
from __future__ import annotations

import asyncio
from app.data.seed import KPIS, SPEND_TREND


async def get_invoice_facts(question: str) -> dict:
    """
    Return invoice facts relevant to the question.
    Mock implementation — returns aggregated invoice data derived from seed.
    """
    await asyncio.sleep(0)

    # Derive simple invoice stats from seed trend data
    total_invoiced = sum(m["invoiced_spend"] for m in SPEND_TREND)
    avg_monthly_invoiced = total_invoiced // len(SPEND_TREND)

    # Mock pending / overdue invoices
    pending_invoices = [
        {
            "invoice_id": "INV-2025-08812",
            "supplier": "Dell Technologies Inc",
            "amount": 284000,
            "due_date": "2025-01-15",
            "status": "pending",
        },
        {
            "invoice_id": "INV-2025-08901",
            "supplier": "Cisco Systems Inc",
            "amount": 156000,
            "due_date": "2025-01-20",
            "status": "pending",
        },
        {
            "invoice_id": "INV-2025-09102",
            "supplier": "Westcon-Comstor",
            "amount": 412000,
            "due_date": "2024-12-31",
            "status": "overdue",
        },
    ]

    return {
        "source": "Invoice Ledger",
        "total_invoiced": KPIS["invoiced_spend"],
        "average_monthly_invoiced": avg_monthly_invoiced,
        "pending_invoices": pending_invoices,
        "overdue_count": sum(1 for i in pending_invoices if i["status"] == "overdue"),
        "three_way_match_rate": 0.91,
        "records_consulted": 12,
    }
