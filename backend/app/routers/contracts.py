"""
GET /api/contracts?status=&region=
GET /api/contracts/expiries
"""
from __future__ import annotations

from datetime import date
from fastapi import APIRouter, Query

from app.data.seed import CONTRACTS
from app.models.schemas import (
    ContractsResponse,
    ContractExpiriesResponse,
    Contract,
    ContractWithExpiry,
)

router = APIRouter(prefix="/api/contracts", tags=["contracts"])


def _days_until(end_date_str: str) -> int:
    today = date.today()
    end = date.fromisoformat(end_date_str)
    return (end - today).days


@router.get("", response_model=ContractsResponse)
async def list_contracts(
    status: str = Query(default=""),
    region: str = Query(default=""),
) -> ContractsResponse:
    """Return contracts filtered by optional status and/or region."""
    results = list(CONTRACTS)

    if status:
        results = [c for c in results if c["status"].lower() == status.lower()]

    if region:
        results = [c for c in results if c["region"].lower() == region.lower()]

    return ContractsResponse(
        contracts=[Contract(**c) for c in results],
        total=len(results),
    )


@router.get("/expiries", response_model=ContractExpiriesResponse)
async def get_contract_expiries() -> ContractExpiriesResponse:
    """
    Return all contracts sorted by end_date ascending,
    with days_until_expiry calculated from today.
    """
    enriched = [
        {**c, "days_until_expiry": _days_until(c["end_date"])}
        for c in CONTRACTS
    ]
    # Sort: soonest expiry first (negative = already expired, appears first)
    enriched.sort(key=lambda c: c["days_until_expiry"])

    return ContractExpiriesResponse(
        contracts=[ContractWithExpiry(**c) for c in enriched],
        total=len(enriched),
    )
