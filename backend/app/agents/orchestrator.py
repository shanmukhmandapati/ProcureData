"""
ProcureData — Agent Orchestrator
Pipeline: intake → clarify → plan → agents → synthesise → stream answer

Routing is keyword-based (no external LLM required).

Yields dicts of the form {"event": str, "data": str} so that
sse-starlette's EventSourceResponse correctly sets both the
`event:` and `data:` fields in the SSE wire format.
"""
from __future__ import annotations

import asyncio
import json
import uuid
from datetime import datetime, timezone
from typing import AsyncGenerator

from app.config import settings, get_permissions
from app.data.seed import QA_RESPONSES, KPIS
from app.agents.spend_agent import get_spend_facts
from app.agents.invoice_agent import get_invoice_facts
from app.agents.supplier_agent import get_supplier_facts
from app.agents.contract_agent import get_contract_facts


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def _sse_event(event: str, data: dict) -> dict:
    """
    Return a dict that EventSourceResponse understands:
      {"event": "<event-name>", "data": "<json-string>"}
    This produces the correct SSE wire format:
      event: <event-name>
      data: <json-string>
    """
    return {"event": event, "data": json.dumps(data)}


def _detect_intent(question: str) -> str:
    """
    Map question text to a QA_RESPONSES key or 'generic'.
    Returns one of: top_vendors | off_contract | consolidation | java_services | generic
    """
    q = question.lower()

    if ("top" in q) and any(kw in q for kw in ["vendor", "supplier", "oem"]):
        return "top_vendors"

    if any(kw in q for kw in ["off contract", "off-contract", "buying off"]):
        return "off_contract"

    if any(kw in q for kw in ["consolidat", "same thing", "overlap"]):
        return "consolidation"

    if "java" in q:
        return "java_services"

    return "generic"


def _detect_region(question: str) -> str | None:
    """Extract a region mention from the question text."""
    q = question.lower()
    for region in ["emea", "apac", "americas", "global"]:
        if region in q:
            return region.upper()
    return None


def _needs_clarification(intent: str, question: str) -> bool:
    """Return True only if intent requires clarification AND no region has been provided."""
    if intent != "off_contract":
        return False
    return _detect_region(question) is None


def _build_citations(sources: list[str]) -> list[dict]:
    """Convert source list to citation objects."""
    source_map = {
        "Spend Lake": "Spend Lake — FY2025 YTD PO & Invoice data",
        "Contract Intelligence": "Contract Intelligence — 5 active agreements",
        "Supplier Master": "Supplier Master — 214 canonical supplier records",
        "Invoice Ledger": "Invoice Ledger — AP transactions FY2025",
    }
    return [
        {"id": idx + 1, "source": src, "record": source_map.get(src, src)}
        for idx, src in enumerate(sources)
    ]


def _apply_role_restrictions(answer_text: str, role: str) -> tuple[str, list[str]]:
    """
    For business_requester: redact contract values from the text and note restricted fields.
    Returns (modified_text, restricted_fields).
    """
    perms = get_permissions(role)
    restricted: list[str] = []

    if not perms["can_see_contract_values"]:
        # Replace dollar-amount patterns with [Restricted]
        import re
        answer_text = re.sub(r'\$[\d,\.]+[MKB]?', '[Restricted]', answer_text)
        restricted.append("contract_values")

    if not perms["can_see_vendor_risk"]:
        restricted.append("vendor_risk")

    return answer_text, restricted


def _build_generic_answer(spend_facts: dict) -> dict:
    """Build a fallback generic spend summary answer."""
    top = spend_facts.get("top_suppliers_by_spend", [])
    top_text = "\n".join(
        f"- **{s['name']}**: ${s['spend']:,} across {s['po_count']} POs"
        for s in top
    )

    text = (
        f"Here is a summary of your current procurement position [Spend¹]:\n\n"
        f"**Total committed spend:** ${spend_facts['total_spend']:,} ({spend_facts['period']})\n"
        f"**PO spend:** ${spend_facts['po_spend']:,}\n"
        f"**Invoiced spend:** ${spend_facts['invoiced_spend']:,}\n"
        f"**Purchase orders:** {spend_facts['po_count']:,}\n\n"
        f"**Top suppliers by spend:**\n{top_text}\n\n"
        "For more specific insights, try asking about top vendors, off-contract spend, "
        "supplier consolidation opportunities, or JAVA services providers."
    )

    return {
        "answer_text": text,
        "confidence": "high",
        "sources": ["Spend Lake"],
        "viz_type": "bar-list",
        "viz_data": [
            {"name": s["name"], "value": s["spend"], "color": "#0072CE"}
            for s in top
        ],
    }


# ---------------------------------------------------------------------------
# Main streaming pipeline
# ---------------------------------------------------------------------------

async def run_pipeline(
    question: str,
    session_id: str,
    role: str,
) -> AsyncGenerator[dict, None]:
    """
    Async generator that yields SSE event dicts:
      {"event": "<name>", "data": "<json-string>"}

    Pipeline stages:
      1. understanding  — parse intent
      2. planning       — decide which agents to call
      3. agent calls    — spend / supplier / contract (parallel conceptually, sequential here)
      4. synthesise     — merge facts into answer
      5. stream answer  — word-by-word
    """
    answer_id = str(uuid.uuid4())

    # ── Stage 1: Understanding ───────────────────────────────────────────────
    yield _sse_event("progress", {"step": "understanding", "label": "Understanding your question..."})
    await asyncio.sleep(settings.delay_understanding)

    intent = _detect_intent(question)

    # ── Clarification gate (off-contract, no region) ─────────────────────────
    if _needs_clarification(intent, question):
        qa = QA_RESPONSES["off_contract"]
        yield _sse_event(
            "clarify",
            {
                "question": qa["clarify_question"],
                "options": qa["clarify_options"],
            },
        )
        yield _sse_event("done", {"answer_id": answer_id})
        return

    # ── Stage 2: Planning ────────────────────────────────────────────────────
    yield _sse_event("progress", {"step": "planning", "label": "Planning query execution..."})
    await asyncio.sleep(settings.delay_planning)

    # ── Stage 3: Agent calls ─────────────────────────────────────────────────
    yield _sse_event("progress", {"step": "consulting_spend", "label": "Consulting Spend Lake..."})
    spend_facts = await get_spend_facts(question)
    await asyncio.sleep(settings.delay_consulting)

    yield _sse_event("progress", {"step": "consulting_supplier", "label": "Consulting Supplier Master..."})
    supplier_facts = await get_supplier_facts(question)
    await asyncio.sleep(settings.delay_consulting)

    yield _sse_event("progress", {"step": "consulting_contract", "label": "Consulting Contract Intelligence..."})
    contract_facts = await get_contract_facts(question)
    await asyncio.sleep(settings.delay_consulting)

    # ── Stage 4: Synthesis ───────────────────────────────────────────────────
    yield _sse_event("progress", {"step": "synthesising", "label": "Synthesising answer..."})
    await asyncio.sleep(settings.delay_synthesising)

    # Resolve answer payload
    if intent in QA_RESPONSES:
        qa = QA_RESPONSES[intent]
        answer_text: str = qa["answer_text"]

        # Inject region into off-contract template
        if intent == "off_contract":
            region = _detect_region(question) or "Global"
            answer_text = answer_text.format(region=region)

        confidence: str = qa["confidence"]
        sources: list[str] = qa["sources"]
        viz_type: str | None = qa.get("viz_type")
        viz_data: list[dict] = qa.get("viz_data", [])
    else:
        # Generic fallback
        generic = _build_generic_answer(spend_facts)
        answer_text = generic["answer_text"]
        confidence = generic["confidence"]
        sources = generic["sources"]
        viz_type = generic["viz_type"]
        viz_data = generic["viz_data"]

    # Apply role-based restrictions
    answer_text, restricted_fields = _apply_role_restrictions(answer_text, role)

    citations = _build_citations(sources)

    # Build viz payload
    viz_payload = None
    if viz_type and viz_data:
        viz_payload = {"type": viz_type, "data": viz_data}

    # ── Stage 5: Stream answer word-by-word ──────────────────────────────────
    words = answer_text.split(" ")
    streamed_text = ""

    for i, word in enumerate(words):
        streamed_text += ("" if i == 0 else " ") + word
        partial_event = {
            "text": streamed_text,
            "citations": citations,
            "confidence": confidence,
            "freshness": KPIS["freshness"],
            "grain": "supplier",
            "viz": viz_payload,
            "restricted_fields": restricted_fields,
        }
        yield _sse_event("answer", partial_event)
        await asyncio.sleep(settings.delay_word_stream)

    # ── Done ─────────────────────────────────────────────────────────────────
    yield _sse_event("done", {"answer_id": answer_id})


# ---------------------------------------------------------------------------
# Audit trace builder (called after pipeline completes)
# ---------------------------------------------------------------------------

async def build_audit_trace(answer_id: str, question: str) -> dict:
    """Build a mock audit execution trace for a given answer_id."""
    now = _now_iso()
    intent = _detect_intent(question)
    qa = QA_RESPONSES.get(intent, {})
    confidence = qa.get("confidence", "medium")

    return {
        "answer_id": answer_id,
        "question": question,
        "steps": [
            {
                "step": "intake",
                "timestamp": now,
                "output": {"intent": intent, "session_id": "session-mock"},
            },
            {
                "step": "planning",
                "timestamp": now,
                "output": {
                    "agents": ["spend_agent", "supplier_agent", "contract_agent"],
                    "strategy": "parallel_consult",
                },
            },
            {
                "step": "spend_agent",
                "timestamp": now,
                "records_consulted": 47,
                "output": {
                    "total_spend": KPIS["total_spend"],
                    "top_suppliers_sampled": 5,
                },
            },
            {
                "step": "supplier_agent",
                "timestamp": now,
                "records_consulted": 8,
                "output": {
                    "duplicate_flags": 2,
                    "consolidation_opportunities": 2,
                },
            },
            {
                "step": "synthesis",
                "timestamp": now,
                "confidence": confidence,
                "output": {
                    "answer_length_words": 120,
                    "citations_generated": 3,
                    "viz_type": qa.get("viz_type"),
                },
            },
        ],
        "total_duration_ms": 2847,
    }
