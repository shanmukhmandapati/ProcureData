"""
GET /api/categories
"""
from __future__ import annotations

from fastapi import APIRouter

from app.data.seed import CATEGORIES
from app.models.schemas import CategoriesResponse, Category

router = APIRouter(prefix="/api", tags=["categories"])


@router.get("/categories", response_model=CategoriesResponse)
async def list_categories() -> CategoriesResponse:
    """Return all spend categories with L1/L2 hierarchy, spend, coverage and trend."""
    return CategoriesResponse(categories=[Category(**c) for c in CATEGORIES])
