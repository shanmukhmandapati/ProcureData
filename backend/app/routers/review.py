"""
POST /api/review-queue/:id/correct
GET  /api/audit/:answer_id  (mounted in ask.py)
"""
from __future__ import annotations

from fastapi import APIRouter, HTTPException

from app.data.seed import REVIEW_QUEUE
from app.models.schemas import ReviewCorrectRequest, ReviewCorrectResponse, ReviewItem

router = APIRouter(prefix="/api", tags=["review"])

# Use a mutable copy so corrections persist for the session lifetime
_queue: list[dict] = [dict(item) for item in REVIEW_QUEUE]


@router.post("/review-queue/{item_id}/correct", response_model=ReviewCorrectResponse)
async def correct_review_item(
    item_id: str,
    body: ReviewCorrectRequest,
) -> ReviewCorrectResponse:
    """
    Submit a human correction for a review-queue item.
    Updates the item status to 'reviewed' and records the correction.
    """
    item = next((i for i in _queue if i["id"] == item_id), None)
    if not item:
        raise HTTPException(status_code=404, detail=f"Review item '{item_id}' not found")

    # Apply correction
    item["status"] = "reviewed"
    item["correction"] = body.correction
    item["reviewer"] = body.reviewer

    return ReviewCorrectResponse(success=True, item=ReviewItem(**item))


@router.get("/review-queue", response_model=list[ReviewItem])
async def list_review_queue() -> list[ReviewItem]:
    """Return all items in the HITL review queue."""
    return [ReviewItem(**i) for i in _queue]
