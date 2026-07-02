"""
POST /api/ask  — SSE streaming Q&A endpoint
GET  /api/audit/:answer_id — execution trace
"""
from __future__ import annotations

import json
from fastapi import APIRouter
from sse_starlette.sse import EventSourceResponse

from app.models.schemas import AskRequest
from app.agents.orchestrator import run_pipeline, build_audit_trace

router = APIRouter(prefix="/api", tags=["ask"])

# In-memory store: answer_id → {question, role, session_id}
_answer_store: dict[str, dict] = {}


@router.post("/ask")
async def ask(request: AskRequest):
    """
    Stream a procurement intelligence answer as Server-Sent Events.

    Each yielded dict has keys:
      event  — "progress" | "clarify" | "answer" | "done"
      data   — JSON-serialised payload string

    EventSourceResponse from sse-starlette emits these as:
      event: <event>
      data:  <data>
    """

    async def event_generator():
        async for evt in run_pipeline(
            question=request.question,
            session_id=request.session_id,
            role=request.role,
        ):
            # Intercept "done" events to persist answer metadata for audit
            if evt.get("event") == "done":
                try:
                    payload = json.loads(evt["data"])
                    aid = payload.get("answer_id")
                    if aid:
                        _answer_store[aid] = {
                            "question": request.question,
                            "role": request.role,
                            "session_id": request.session_id,
                        }
                except Exception:
                    pass

            yield evt

    return EventSourceResponse(event_generator())


@router.get("/audit/{answer_id}")
async def get_audit(answer_id: str):
    """
    GET /api/audit/:answer_id
    Returns mock execution trace for the given answer.
    """
    stored = _answer_store.get(answer_id)
    question = stored["question"] if stored else "Unknown question"
    trace = await build_audit_trace(answer_id, question)
    return trace
