"""
ProcureData — FastAPI Application
Mounts all routers and configures CORS + health endpoint.
"""
from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routers import (
    ask,
    command_centre,
    spend,
    vendors,
    categories,
    contracts,
    review,
)

# ---------------------------------------------------------------------------
# Application factory
# ---------------------------------------------------------------------------

app = FastAPI(
    title="ProcureData API",
    description="Enterprise Procurement Intelligence Platform — Backend",
    version=settings.app_version,
    docs_url="/docs",
    redoc_url="/redoc",
)

# ---------------------------------------------------------------------------
# CORS — allow the Vite/React dev server and any other local origin
# ---------------------------------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Routers
# ---------------------------------------------------------------------------

app.include_router(ask.router)
app.include_router(command_centre.router)
app.include_router(spend.router)
app.include_router(vendors.router)
app.include_router(categories.router)
app.include_router(contracts.router)
app.include_router(review.router)

# ---------------------------------------------------------------------------
# Health
# ---------------------------------------------------------------------------

@app.get("/api/health", tags=["health"])
async def health_check():
    """Liveness probe — returns service status and version."""
    return {"status": "ok", "version": settings.app_version}


# ---------------------------------------------------------------------------
# Root redirect (developer convenience)
# ---------------------------------------------------------------------------

@app.get("/", include_in_schema=False)
async def root():
    return {"message": "ProcureData API — visit /docs for the OpenAPI explorer"}
