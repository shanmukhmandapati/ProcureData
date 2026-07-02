"""
ProcureData — Application Configuration
Centralised settings, role definitions, and streaming parameters.
"""
from __future__ import annotations

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_env: str = "development"
    app_host: str = "0.0.0.0"
    app_port: int = 8000
    app_version: str = "1.0.0"

    # CORS origins (comma-separated in env)
    cors_origins: list[str] = ["http://localhost:3000", "http://localhost:5173"]

    # SSE streaming delays (seconds)
    delay_understanding: float = 0.4
    delay_planning: float = 0.3
    delay_consulting: float = 0.5
    delay_synthesising: float = 0.3
    delay_word_stream: float = 0.03

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8"}


settings = Settings()

# ---------------------------------------------------------------------------
# Role-based access permissions
# ---------------------------------------------------------------------------
ROLE_PERMISSIONS: dict[str, dict[str, bool]] = {
    "global_category_lead": {
        "can_see_commercial": True,
        "can_see_contract_values": True,
        "can_see_vendor_risk": True,
        "can_export": True,
    },
    "regional_procurement_lead": {
        "can_see_commercial": True,
        "can_see_contract_values": False,
        "can_see_vendor_risk": True,
        "can_export": True,
    },
    "business_requester": {
        "can_see_commercial": False,
        "can_see_contract_values": False,
        "can_see_vendor_risk": False,
        "can_export": False,
    },
    "ai_ops_reviewer": {
        "can_see_commercial": True,
        "can_see_contract_values": True,
        "can_see_vendor_risk": True,
        "can_export": True,
    },
    "admin": {
        "can_see_commercial": True,
        "can_see_contract_values": True,
        "can_see_vendor_risk": True,
        "can_export": True,
    },
}


def get_permissions(role: str) -> dict[str, bool]:
    """Return permission dict for a given role; defaults to most restrictive."""
    return ROLE_PERMISSIONS.get(
        role,
        {
            "can_see_commercial": False,
            "can_see_contract_values": False,
            "can_see_vendor_risk": False,
            "can_export": False,
        },
    )
