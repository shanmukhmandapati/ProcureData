"""
ProcureData — Pydantic Schemas
All request and response models used across routers and agents.
"""
from __future__ import annotations

from typing import Any, Optional, Union
from pydantic import BaseModel, Field


# ---------------------------------------------------------------------------
# Common / Shared
# ---------------------------------------------------------------------------

class HealthResponse(BaseModel):
    status: str
    version: str


# ---------------------------------------------------------------------------
# KPI / Command Centre
# ---------------------------------------------------------------------------

class KPIItem(BaseModel):
    key: str
    label: str
    value: Union[int, float, str]
    unit: Optional[str] = None
    vs_prior: Optional[Union[int, float, str]] = None


class KPIsResponse(BaseModel):
    kpis: list[KPIItem]
    period: str
    freshness: str


# ---------------------------------------------------------------------------
# Insights / Proactive
# ---------------------------------------------------------------------------

class Insight(BaseModel):
    id: str
    severity: str  # "amber" | "red" | "green"
    title: str
    finding: str
    link: str
    link_label: str
    created_at: str


class InsightsResponse(BaseModel):
    insights: list[Insight]


# ---------------------------------------------------------------------------
# Spend
# ---------------------------------------------------------------------------

class SpendTrendPoint(BaseModel):
    month: str
    po_spend: int
    invoiced_spend: int


class SpendTrendResponse(BaseModel):
    series: list[SpendTrendPoint]
    window: str


class SpendTypeSplitSegment(BaseModel):
    name: str
    value: float
    amount: int


class SpendTypeSplitResponse(BaseModel):
    segments: list[SpendTypeSplitSegment]


# ---------------------------------------------------------------------------
# Vendors / Suppliers
# ---------------------------------------------------------------------------

class Supplier(BaseModel):
    id: str
    name: str
    parent_id: Optional[str] = None
    spend: int
    po_count: int
    category: str
    region: str
    status: str
    risk: str
    esg: str
    contract_count: int
    duplicate_flag: bool
    country: str
    duns: str
    tax_id: str
    consolidation_candidates: list[str]
    approved_distributor: bool


class SupplierDetail(Supplier):
    children: list[Supplier] = Field(default_factory=list)


class VendorsResponse(BaseModel):
    vendors: list[Supplier]
    total: int


# ---------------------------------------------------------------------------
# Categories
# ---------------------------------------------------------------------------

class Category(BaseModel):
    id: str
    l1: str
    l2s: list[str]
    spend: int
    coverage_pct: int
    trend: float


class CategoriesResponse(BaseModel):
    categories: list[Category]


# ---------------------------------------------------------------------------
# Contracts
# ---------------------------------------------------------------------------

class Contract(BaseModel):
    id: str
    supplier: str
    supplier_id: str
    title: str
    value: int
    currency: str
    region: str
    status: str
    start_date: str
    end_date: str
    renewal_alert: str
    category: str
    off_contract_variance: float
    coterm_id: Optional[str] = None
    auto_renew: bool
    owner: str


class ContractWithExpiry(Contract):
    days_until_expiry: int


class ContractsResponse(BaseModel):
    contracts: list[Contract]
    total: int


class ContractExpiriesResponse(BaseModel):
    contracts: list[ContractWithExpiry]
    total: int


# ---------------------------------------------------------------------------
# Review Queue / HITL
# ---------------------------------------------------------------------------

class ReviewItem(BaseModel):
    id: str
    type: str
    description: str
    suggested_l1: Optional[str] = None
    suggested_l2: Optional[str] = None
    confidence: float
    status: str


class ReviewCorrectRequest(BaseModel):
    correction: str
    reviewer: str


class ReviewCorrectResponse(BaseModel):
    success: bool
    item: ReviewItem


# ---------------------------------------------------------------------------
# Ask / SSE
# ---------------------------------------------------------------------------

class AskRequest(BaseModel):
    question: str
    session_id: str = Field(default="default-session")
    role: str = Field(default="global_category_lead")


class Citation(BaseModel):
    id: int
    source: str
    record: str


class VizDataPoint(BaseModel):
    name: str
    value: Union[int, float]
    color: Optional[str] = None


class VizPayload(BaseModel):
    type: str
    data: list[VizDataPoint]


# SSE event payloads — used as dicts when emitting, typed here for docs
class ProgressEvent(BaseModel):
    step: str
    label: str


class ClarifyEvent(BaseModel):
    question: str
    options: list[str]


class AnswerEvent(BaseModel):
    text: str
    citations: list[Citation]
    confidence: str
    freshness: str
    grain: str
    viz: Optional[VizPayload] = None
    restricted_fields: list[str] = Field(default_factory=list)


class DoneEvent(BaseModel):
    answer_id: str


# ---------------------------------------------------------------------------
# Audit
# ---------------------------------------------------------------------------

class AuditStep(BaseModel):
    step: str
    timestamp: str
    records_consulted: Optional[int] = None
    output: dict[str, Any]


class AuditResponse(BaseModel):
    answer_id: str
    question: str
    steps: list[AuditStep]
    total_duration_ms: int
