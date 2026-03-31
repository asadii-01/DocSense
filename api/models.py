"""
DocSense API Models
Pydantic schemas for request/response validation.
"""

from datetime import datetime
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
    user_company: Optional[str] = None
    company_department: Optional[str] = None
    role: Optional[str] = None
    location: Optional[str] = None


class UserResponse(BaseModel):
    """Response with basic user details."""

    id: int
    username: str
    email: str
    full_name: str
    user_company: Optional[str] = None
    company_department: Optional[str] = None
    role: Optional[str] = None
    location: Optional[str] = None
    selected_company: Optional[str] = None
    preferences: Optional[dict[str, bool]] = None
    model_config = ConfigDict(from_attributes=True)


class Token(BaseModel):
    """JWT response model."""

    access_token: str
    token_type: str


class UserUpdateRequest(BaseModel):
    """Request to update current user profile fields."""

    full_name: Optional[str] = None
    email: Optional[str] = None
    user_company: Optional[str] = None
    company_department: Optional[str] = None
    role: Optional[str] = None
    location: Optional[str] = None


class PreferencesUpdateRequest(BaseModel):
    """Request to update user preference toggles."""

    twoFactor: Optional[bool] = None
    emailNotifications: Optional[bool] = None
    activityLog: Optional[bool] = None
    analytics: Optional[bool] = None


class PreferencesResponse(BaseModel):
    """Response containing effective user preferences."""

    preferences: dict[str, bool]


class DocumentSummary(BaseModel):
    """Policy/document list item for library views."""

    id: str
    title: str
    company: str
    source_file: str
    pages: int
    size: Optional[str] = None
    category: str = "General"
    status: str = "draft"
    last_modified: Optional[datetime] = None


class DocumentListResponse(BaseModel):
    """Response from /api/documents endpoint."""

    documents: list[DocumentSummary]


class DocumentSection(BaseModel):
    """Document section data for viewer rendering."""

    id: int
    title: str
    content: str
    page: int | str


class DocumentDetailResponse(BaseModel):
    """Response from /api/documents/{document_id}."""

    id: str
    title: str
    company: str
    source_file: str
    pages: int
    size: Optional[str] = None
    last_modified: Optional[datetime] = None
    pdf_url: Optional[str] = None
    pdf_url_expires_at: Optional[datetime] = None
    sections: list[DocumentSection]


class DocumentPdfLinkResponse(BaseModel):
    """Signed short-lived PDF access URL for a document."""

    pdf_url: str
    expires_at: datetime
