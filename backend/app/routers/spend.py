"""
GET /api/spend/trend?window=12m|18m
GET /api/spend/type-split
"""
from __future__ import annotations

from fastapi import APIRouter, Query

from app.data.seed import SPEND_TREND, SPEND_TYPE_SPLIT
from app.models.schemas import (
    SpendTrendResponse,
    SpendTrendPoint,
    SpendTypeSplitResponse,
    SpendTypeSplitSegment,
)

router = APIRouter(prefix="/api/spend", tags=["spend"])


@router.get("/trend", response_model=SpendTrendResponse)
async def get_spend_trend(
    window: str = Query(default="12m", pattern="^(12m|18m)$"),
) -> SpendTrendResponse:
    """
    Return monthly spend trend data.
    window=12m → last 12 months (all seed data)
    window=18m → same 12 months repeated with prefix (mock extension)
    """
    if window == "12m":
        series = SPEND_TREND
    else:
        # Simulate 18 months by prepending 6 scaled-down months
        prefix = [
            {
                "month": f"T-{6 - i}",
                "po_spend": int(p["po_spend"] * 0.88),
                "invoiced_spend": int(p["invoiced_spend"] * 0.88),
            }
            for i, p in enumerate(SPEND_TREND[:6])
        ]
        series = prefix + list(SPEND_TREND)

    return SpendTrendResponse(
        series=[SpendTrendPoint(**p) for p in series],
        window=window,
    )


@router.get("/type-split", response_model=SpendTypeSplitResponse)
async def get_spend_type_split() -> SpendTypeSplitResponse:
    """Return spend breakdown by type (Own Use / Resale / Intercompany / Unknown)."""
    return SpendTypeSplitResponse(
        segments=[SpendTypeSplitSegment(**s) for s in SPEND_TYPE_SPLIT]
    )
