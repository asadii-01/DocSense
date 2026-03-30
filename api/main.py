"""
DocSense FastAPI Backend Server
Exposes the RAG pipeline as a REST API for the Next.js frontend.
"""

from pathlib import Path
from typing import Optional

from fastapi import FastAPI, UploadFile, File, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from src.config import settings
from src.database import engine, get_db
from src.models_db import Base, User
from api.models import (
    AskRequest,
    AskResponse,
    SelectRequest,
    SelectResponse,
    CompanyListResponse,
    IngestResponse,
    ResetResponse,
    Source,
)
from api.sessions import session_store
from api.auth import router as auth_router, get_current_user

# Create database tables
Base.metadata.create_all(bind=engine)

# Initialize FastAPI app
app = FastAPI(
    title="DocSense API",
    description="RAG-powered compliance assistant API",
    version="1.0.0",
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.FRONTEND_URL,
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)


@app.get("/api/companies", response_model=CompanyListResponse)
async def list_companies(
    current_user: User = Depends(get_current_user), db: Session = Depends(get_db)
):
    """Return list of available company document stores."""
    app_instance = session_store.get_or_create(db, current_user)
    companies = app_instance.get_available_companies()
    return CompanyListResponse(companies=companies)


@app.post("/api/select", response_model=SelectResponse)
async def select_company(
    request: SelectRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Activate a pre-loaded company's vector store."""
    app_instance = session_store.get_or_create(db, current_user)
    success = app_instance.select_company(request.company)

    if success:
        session_store.save_state(db, current_user, app_instance)
        return SelectResponse(
            success=True,
            message=f"Successfully selected {request.company}.",
            company=request.company,
        )
    else:
        return SelectResponse(
            success=False,
            message=f"Company '{request.company}' not found. Please check available companies.",
        )


@app.post("/api/ingest", response_model=IngestResponse)
async def ingest_document(
    file: UploadFile = File(...),
    company_name: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Upload and index a PDF document."""
    app_instance = session_store.get_or_create(db, current_user)

    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")

    # Save uploaded file
    upload_dir = settings.UPLOADS_DIR
    upload_dir.mkdir(parents=True, exist_ok=True)
    file_path = upload_dir / file.filename

    try:
        with open(file_path, "wb") as f:
            content = await file.read()
            f.write(content)

        # Ingest the document
        name = company_name or Path(file.filename).stem.replace("_", " ").title()
        result_name = app_instance.ingest_document(file_path, name)

        session_store.save_state(db, current_user, app_instance)

        return IngestResponse(
            success=True,
            message=f"Successfully ingested '{file.filename}' as '{result_name}'.",
            company=result_name,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ingestion failed: {str(e)}")


@app.post("/api/ask", response_model=AskResponse)
async def ask_question(
    request: AskRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Submit a question and get an answer with source citations."""
    app_instance = session_store.get_or_create(db, current_user)

    if not request.question.strip():
        raise HTTPException(status_code=400, detail="Question cannot be empty.")

    try:
        result = app_instance.ask(request.question)
        session_store.save_state(db, current_user, app_instance)
        return AskResponse(
            answer=result["answer"],
            sources=[Source(**s) for s in result["sources"]],
            confidence_hint=result.get("confidence_hint"),
            confidence_score=result.get("confidence_score"),
        )
    except Exception as e:
        raise HTTPException(
            status_code=500, detail=f"Error processing question: {str(e)}"
        )


@app.post("/api/reset", response_model=ResetResponse)
async def reset_session(
    current_user: User = Depends(get_current_user), db: Session = Depends(get_db)
):
    """Clear the session's conversation memory."""
    app_instance = session_store.get_or_create(db, current_user)
    app_instance.reset_memory()
    session_store.save_state(db, current_user, app_instance)
    return ResetResponse(
        success=True,
        message="Session memory cleared successfully.",
    )


@app.get("/api/health")
async def health_check():
    """Health check endpoint."""
    issues = settings.validate()
    return {
        "status": "healthy" if not issues else "degraded",
        "issues": issues,
        "active_sessions": session_store.count(),
    }
