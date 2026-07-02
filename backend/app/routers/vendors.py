"""
GET /api/vendors?search=&region=&risk=&status=
GET /api/vendors/:id
"""
from __future__ import annotations

from fastapi import APIRouter, Query, HTTPException

from app.data.seed import SUPPLIERS
from app.models.schemas import VendorsResponse, Supplier, SupplierDetail

router = APIRouter(prefix="/api", tags=["vendors"])


def _filter_suppliers(
    search: str = "",
    region: str = "",
    risk: str = "",
    status: str = "",
) -> list[dict]:
    results = list(SUPPLIERS)

    if search:
        s = search.lower()
        results = [r for r in results if s in r["name"].lower() or s in r["category"].lower()]

    if region:
        results = [r for r in results if r["region"].lower() == region.lower()]

    if risk:
        results = [r for r in results if r["risk"].lower() == risk.lower()]

    if status:
        results = [r for r in results if r["status"].lower() == status.lower()]

    return results


@router.get("/vendors", response_model=VendorsResponse)
async def list_vendors(
    search: str = Query(default=""),
    region: str = Query(default=""),
    risk:   str = Query(default=""),
    status: str = Query(default=""),
) -> VendorsResponse:
    """Return filtered list of suppliers / vendors."""
    filtered = _filter_suppliers(search=search, region=region, risk=risk, status=status)
    return VendorsResponse(
        vendors=[Supplier(**s) for s in filtered],
        total=len(filtered),
    )


@router.get("/vendors/{vendor_id}", response_model=SupplierDetail)
async def get_vendor(vendor_id: str) -> SupplierDetail:
    """
    Return a single supplier with its child suppliers resolved.
    """
    supplier = next((s for s in SUPPLIERS if s["id"] == vendor_id), None)
    if not supplier:
        raise HTTPException(status_code=404, detail=f"Supplier '{vendor_id}' not found")

    # Resolve child suppliers (those whose parent_id matches this supplier)
    children = [
        Supplier(**s)
        for s in SUPPLIERS
        if s.get("parent_id") == vendor_id
    ]

    return SupplierDetail(**supplier, children=children)
