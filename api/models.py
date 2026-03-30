"""
DocSense API Models
Pydantic schemas for request/response validation.
"""

from typing import Optional
from pydantic import BaseModel, ConfigDict


# --- Request Models ---


class SelectRequest(BaseModel):
    """Request to select a pre-loaded company."""

    company: str


class AskRequest(BaseModel):
    """Request to ask a question about a policy document."""

    question: str


# --- Response Models ---


class Source(BaseModel):
    """A source citation from a retrieved document chunk."""

    company: str
    source_file: str
    page: int | str
    snippet: str


class AskResponse(BaseModel):
    """Response from the /api/ask endpoint."""

    answer: str
    sources: list[Source]
    confidence_hint: Optional[str] = None
    confidence_score: Optional[float] = None


class CompanyListResponse(BaseModel):
    """Response from the /api/companies endpoint."""

    companies: list[str]


class SelectResponse(BaseModel):
    """Response from the /api/select endpoint."""

    success: bool
    message: str
    company: Optional[str] = None


class IngestResponse(BaseModel):
    """Response from the /api/ingest endpoint."""

    success: bool
    message: str
    company: Optional[str] = None


class ResetResponse(BaseModel):
    """Response from the /api/reset endpoint."""

    success: bool
    message: str


# --- Auth Models ---
class UserCreate(BaseModel):
    """Request to create a new user."""

    username: str
    email: str
    password: str
    full_name: str
    role: Optional[str] = None
    company_department: Optional[str] = None
    location: Optional[str] = None


class UserResponse(BaseModel):
    """Response with basic user details."""

    id: int
    username: str
    email: str
    full_name: str
    role: Optional[str] = None
    company_department: Optional[str] = None
    location: Optional[str] = None
    selected_company: Optional[str] = None
    model_config = ConfigDict(from_attributes=True)


class Token(BaseModel):
    """JWT response model."""

    access_token: str
    token_type: str
