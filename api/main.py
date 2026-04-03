"""
DocSense FastAPI Backend Server
Exposes the RAG pipeline as a REST API for the Next.js frontend.
"""

from pathlib import Path
import base64
import os
from datetime import datetime, timedelta
from typing import Optional

from fastapi import (
    FastAPI,
    UploadFile,
    File,
    Depends,
    HTTPException,
    Request,
    Query,
    Form,
)
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from jose import JWTError, jwt
from sqlalchemy.orm import Session

from src.config import settings
from src.database import engine, get_db, ensure_user_table_columns
from src.models_db import Base, User
from src.ingestor import get_or_create_collection
from api.models import (
    AskRequest,
    AskResponse,
    SelectRequest,
    SelectResponse,
    CompanyListResponse,
    IngestResponse,
    ResetResponse,
    Source,
    DocumentListResponse,
    DocumentSummary,
    DocumentDetailResponse,
    DocumentSection,
    DocumentPdfLinkResponse,
)
from api.sessions import session_store
from api.auth import router as auth_router, get_current_user, SECRET_KEY, ALGORITHM

PDF_URL_EXPIRE_SECONDS = int(os.getenv("PDF_URL_EXPIRE_SECONDS", "120"))

# Create database tables
Base.metadata.create_all(bind=engine)
ensure_user_table_columns()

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


def _document_id(company: str, source_file: str) -> str:
    raw = f"{company}||{source_file}".encode("utf-8")
    return base64.urlsafe_b64encode(raw).decode("utf-8").rstrip("=")


def _decode_document_id(document_id: str) -> tuple[str, str]:
    padding = "=" * ((4 - len(document_id) % 4) % 4)
    decoded = base64.urlsafe_b64decode((document_id + padding).encode("utf-8")).decode(
        "utf-8"
    )
    company, source_file = decoded.split("||", maxsplit=1)
    return company, source_file


def _format_size(size_bytes: int) -> str:
    if size_bytes < 1024:
        return f"{size_bytes} B"
    if size_bytes < 1024 * 1024:
        return f"{size_bytes / 1024:.1f} KB"
    return f"{size_bytes / (1024 * 1024):.1f} MB"


def _find_document_file(source_file: str) -> Optional[Path]:
    for candidate in [
        settings.UPLOADS_DIR / source_file,
        settings.PRELOADED_DIR / source_file,
    ]:
        if candidate.exists():
            return candidate
    return None


def _infer_category(source_file: str) -> str:
    name = source_file.lower()
    if "privacy" in name:
        return "Privacy"
    if "security" in name:
        return "Security"
    if "conduct" in name or "hr" in name:
        return "HR"
    if "terms" in name or "agreement" in name:
        return "Legal"
    return "Compliance"


def _create_pdf_access_token(document_id: str, username: str) -> tuple[str, datetime]:
    expires_at = datetime.utcnow() + timedelta(seconds=PDF_URL_EXPIRE_SECONDS)
    payload = {
        "sub": username,
        "doc": document_id,
        "type": "pdf_access",
        "exp": expires_at,
    }
    token = jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)
    return token, expires_at


def _validate_pdf_access_token(token: str, document_id: str) -> dict:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
    except JWTError:
        raise HTTPException(
            status_code=401, detail="Invalid or expired PDF access token"
        )

    if payload.get("type") != "pdf_access" or payload.get("doc") != document_id:
        raise HTTPException(
            status_code=403, detail="PDF token does not match requested document"
        )

    return payload


@app.get("/api/documents", response_model=DocumentListResponse)
async def list_documents(
    current_user: User = Depends(get_current_user), db: Session = Depends(get_db)
):
    """Return a normalized document list from all available company collections."""
    app_instance = session_store.get_or_create(db, current_user)
    documents: list[DocumentSummary] = []

    for company in app_instance.get_available_companies():
        collection = get_or_create_collection(company)
        if collection.count() == 0:
            continue

        rows = collection.get(include=["metadatas"])
        metadatas = rows.get("metadatas") or []

        source_pages: dict[str, int] = {}
        for meta in metadatas:
            if not meta:
                continue

            source_file = str(meta.get("source_file", "Unknown"))
            raw_page = meta.get("page", -1)
            page_num = raw_page if isinstance(raw_page, int) else -1

            if source_file not in source_pages:
                source_pages[source_file] = page_num
            else:
                source_pages[source_file] = max(source_pages[source_file], page_num)

        for source_file, max_page in source_pages.items():
            file_path = _find_document_file(source_file)
            size = _format_size(file_path.stat().st_size) if file_path else None
            mtime = (
                datetime.fromtimestamp(file_path.stat().st_mtime) if file_path else None
            )
            title = Path(source_file).stem.replace("_", " ").replace("-", " ").title()

            documents.append(
                DocumentSummary(
                    id=_document_id(company, source_file),
                    title=title,
                    company=company,
                    source_file=source_file,
                    pages=max(max_page + 1, 1),
                    size=size,
                    category=_infer_category(source_file),
                    status="compliant",
                    last_modified=mtime,
                )
            )

    documents.sort(key=lambda item: item.last_modified or datetime.min, reverse=True)
    return DocumentListResponse(documents=documents)


@app.get("/api/documents/{document_id}", response_model=DocumentDetailResponse)
async def get_document_detail(
    request: Request,
    document_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return reconstructed document sections grouped by source page."""
    session_store.get_or_create(db, current_user)

    try:
        company, source_file = _decode_document_id(document_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid document id")

    collection = get_or_create_collection(company)
    rows = collection.get(
        where={"source_file": source_file}, include=["documents", "metadatas"]
    )
    docs = rows.get("documents") or []
    metadatas = rows.get("metadatas") or []

    if not docs:
        raise HTTPException(status_code=404, detail="Document not found")

    sections_by_page: dict[int | str, list[str]] = {}
    for content, meta in zip(docs, metadatas):
        raw_page = (meta or {}).get("page", "N/A")
        page = raw_page + 1 if isinstance(raw_page, int) and raw_page >= 0 else "N/A"
        sections_by_page.setdefault(page, []).append(content)

    numeric_pages = sorted([p for p in sections_by_page.keys() if isinstance(p, int)])
    non_numeric_pages = [p for p in sections_by_page.keys() if not isinstance(p, int)]
    ordered_pages: list[int | str] = numeric_pages + non_numeric_pages

    sections: list[DocumentSection] = []
    for idx, page in enumerate(ordered_pages, start=1):
        text = "\n\n".join(sections_by_page[page]).strip()
        sections.append(
            DocumentSection(
                id=idx,
                title=f"Page {page}" if isinstance(page, int) else f"Section {idx}",
                content=text,
                page=page,
            )
        )

    file_path = _find_document_file(source_file)
    size = _format_size(file_path.stat().st_size) if file_path else None
    mtime = datetime.fromtimestamp(file_path.stat().st_mtime) if file_path else None
    title = Path(source_file).stem.replace("_", " ").replace("-", " ").title()
    pdf_url = None
    pdf_url_expires_at = None

    if file_path:
        token, expires_at = _create_pdf_access_token(document_id, current_user.username)
        pdf_url_expires_at = expires_at
        pdf_url = str(request.url_for("get_document_pdf", document_id=document_id))
        pdf_url = f"{pdf_url}?token={token}"

    return DocumentDetailResponse(
        id=document_id,
        title=title,
        company=company,
        source_file=source_file,
        pages=max(len(numeric_pages), 1),
        size=size,
        last_modified=mtime,
        pdf_url=pdf_url,
        pdf_url_expires_at=pdf_url_expires_at,
        sections=sections,
    )


@app.get(
    "/api/documents/{document_id}/pdf-link", response_model=DocumentPdfLinkResponse
)
async def get_document_pdf_link(
    request: Request,
    document_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Create a short-lived signed URL for original PDF access."""
    session_store.get_or_create(db, current_user)

    try:
        company, source_file = _decode_document_id(document_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid document id")

    collection = get_or_create_collection(company)
    rows = collection.get(where={"source_file": source_file})
    if not (rows.get("ids") or []):
        raise HTTPException(status_code=404, detail="Document not found")

    file_path = _find_document_file(source_file)
    if not file_path:
        raise HTTPException(status_code=404, detail="Original PDF file not found")

    token, expires_at = _create_pdf_access_token(document_id, current_user.username)
    pdf_url = str(request.url_for("get_document_pdf", document_id=document_id))

    return DocumentPdfLinkResponse(
        pdf_url=f"{pdf_url}?token={token}",
        expires_at=expires_at,
    )


@app.get("/api/documents/{document_id}/pdf", name="get_document_pdf")
async def get_document_pdf(document_id: str, token: str = Query(..., min_length=10)):
    """Serve original PDF only for valid short-lived signed tokens."""
    _validate_pdf_access_token(token, document_id)

    try:
        company, source_file = _decode_document_id(document_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid document id")

    collection = get_or_create_collection(company)
    rows = collection.get(where={"source_file": source_file})
    if not (rows.get("ids") or []):
        raise HTTPException(status_code=404, detail="Document not found")

    file_path = _find_document_file(source_file)
    if not file_path:
        raise HTTPException(status_code=404, detail="Original PDF file not found")

    return FileResponse(
        path=file_path,
        media_type="application/pdf",
        headers={
            "Cache-Control": "no-store",
            "Content-Disposition": f'inline; filename="{source_file}"',
        },
    )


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
    company_name: Optional[str] = Form(None),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Upload and index a PDF document."""
    app_instance = session_store.get_or_create(db, current_user)

    company_name = company_name.strip() if company_name else None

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


@app.delete("/api/documents/{document_id}")
async def delete_document(
    document_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Delete a document from a company's collection."""
    session_store.get_or_create(db, current_user)

    try:
        company, source_file = _decode_document_id(document_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid document id")

    collection = get_or_create_collection(company)

    # Delete from Chroma collection
    collection.delete(where={"source_file": source_file})

    # Delete the physical file if it exists
    file_path = _find_document_file(source_file)
    if file_path and file_path.exists():
        try:
            file_path.unlink()
        except Exception as e:
            # Log but don't fail if file deletion fails
            print(f"Warning: Could not delete file {file_path}: {e}")

    return {
        "success": True,
        "message": f"Document '{Path(source_file).stem}' deleted successfully.",
    }


@app.put("/api/documents/{document_id}")
async def update_document(
    document_id: str,
    request: dict,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Update document metadata (company name or category)."""
    session_store.get_or_create(db, current_user)

    try:
        company, source_file = _decode_document_id(document_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid document id")

    new_company = request.get("company", company)
    new_category = request.get("category")

    collection = get_or_create_collection(company)

    # 1. FETCH EVERYTHING FIRST (Do not put "ids" in the include list)
    # Including embeddings ensures we don't lose them or force Chroma to recalculate them during a move.
    rows = collection.get(
        where={"source_file": source_file},
        include=["documents", "metadatas", "embeddings"],
    )

    ids = rows.get("ids")
    if not ids:
        raise HTTPException(status_code=404, detail="Document not found")

    metadatas = rows.get("metadatas") or []
    documents = rows.get("documents") or []
    embeddings = rows.get("embeddings")

    # 2. UPDATE METADATA IN MEMORY
    for i in range(len(metadatas)):
        if metadatas[i] is None:
            metadatas[i] = {}
        if new_category:
            metadatas[i]["category"] = new_category
        if new_company != company:
            metadatas[i]["company"] = new_company

    # 3. APPLY CHANGES TO DATABASE
    if new_company != company:
        # Move to new collection
        new_collection = get_or_create_collection(new_company)

        # Prepare the data package
        upsert_kwargs = {
            "ids": ids,
            "documents": documents,
            "metadatas": metadatas,
        }
        if embeddings is not None:
            upsert_kwargs["embeddings"] = embeddings

        # Copy to the new collection first
        new_collection.upsert(**upsert_kwargs)

        # SAFE TO DELETE NOW
        # We delete by IDs since it's faster and more precise than deleting by where={}
        collection.delete(ids=ids)

    else:
        # Just update metadata in existing collection
        # Use .update() instead of .upsert() when only modifying metadata
        collection.update(ids=ids, metadatas=metadatas)

    return {
        "success": True,
        "message": "Document updated successfully.",
    }


@app.get("/api/health")
async def health_check():
    """Health check endpoint."""
    issues = settings.validate()
    return {
        "status": "healthy" if not issues else "degraded",
        "issues": issues,
        "active_sessions": session_store.count(),
    }
