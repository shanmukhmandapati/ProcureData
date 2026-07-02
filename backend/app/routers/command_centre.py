"""
GET /api/command-centre/kpis
GET /api/insights/proactive
"""
from __future__ import annotations

from fastapi import APIRouter

from app.data.seed import KPIS, INSIGHTS
from app.models.schemas import KPIsResponse, KPIItem, InsightsResponse, Insight

router = APIRouter(prefix="/api", tags=["command-centre"])

# Mapping raw KPIS dict to typed KPIItem list
_KPI_DEFINITIONS = [
    {"key": "total_spend",      "label": "Total Spend",       "unit": "USD"},
    {"key": "po_spend",         "label": "PO Spend",          "unit": "USD"},
    {"key": "invoiced_spend",   "label": "Invoiced Spend",    "unit": "USD"},
    {"key": "po_count",         "label": "Purchase Orders",   "unit": "count",  "vs_prior_key": "po_count_vs_prior"},
    {"key": "po_lines",         "label": "PO Lines",          "unit": "count"},
    {"key": "supplier_count",   "label": "Active Suppliers",  "unit": "count",  "vs_prior_key": "supplier_new"},
]


@router.get("/command-centre/kpis", response_model=KPIsResponse)
async def get_kpis() -> KPIsResponse:
    """Return headline KPIs for the command centre dashboard."""
    items: list[KPIItem] = []
    for defn in _KPI_DEFINITIONS:
        vs_prior_key = defn.get("vs_prior_key")
        items.append(
            KPIItem(
                key=defn["key"],
                label=defn["label"],
                value=KPIS[defn["key"]],
                unit=defn.get("unit"),
                vs_prior=KPIS.get(vs_prior_key) if vs_prior_key else None,
            )
        )

    return KPIsResponse(
        kpis=items,
        period=KPIS["period"],
        freshness=KPIS["freshness"],
    )


@router.get("/insights/proactive", response_model=InsightsResponse)
async def get_proactive_insights() -> InsightsResponse:
    """Return proactive AI-generated insights."""
    return InsightsResponse(insights=[Insight(**i) for i in INSIGHTS])
