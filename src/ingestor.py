"""
DocSense Ingestor Module
Handles PDF loading, text chunking, embedding, and ChromaDB vector store management.
Uses sentence-transformers for local embeddings and ChromaDB for persistent storage.
"""

import os
import re
from pathlib import Path
from typing import Optional

import chromadb
from sentence_transformers import SentenceTransformer
from langchain_community.document_loaders import PyMuPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document

from src.config import settings


# ---------------------------------------------------------------------------
# Singleton embedding model – loaded once, reused across calls
# ---------------------------------------------------------------------------
_embedding_model: Optional[SentenceTransformer] = None


def get_embedding_model() -> SentenceTransformer:
    """Return the singleton SentenceTransformer embedding model."""
    global _embedding_model
    if _embedding_model is None:
        print(f"Loading embedding model: {settings.EMBEDDING_MODEL}")
        _embedding_model = SentenceTransformer(settings.EMBEDDING_MODEL)
        print("Embedding model loaded.")
    return _embedding_model


# ---------------------------------------------------------------------------
# Singleton ChromaDB client – persistent across sessions
# ---------------------------------------------------------------------------
_chroma_client: Optional[chromadb.PersistentClient] = None


def get_chroma_client() -> chromadb.PersistentClient:
    """Return the singleton ChromaDB persistent client."""
    global _chroma_client
    if _chroma_client is None:
        _chroma_client = chromadb.PersistentClient(path=str(settings.CHROMA_DB_DIR))
        print(f"ChromaDB client initialized at: {settings.CHROMA_DB_DIR}")
    return _chroma_client


def _collection_name(company_name: str) -> str:
    """
    Convert a human-readable company name to a valid ChromaDB collection name.
    ChromaDB collection names must be 3-63 chars, start/end with alphanumeric,
    and contain only alphanumerics, underscores, or hyphens.
    """
    slug = company_name.lower().replace(" ", "_")
    name = f"{settings.CHROMA_COLLECTION_PREFIX}_{slug}"
    # Ensure valid chars only
    name = "".join(c if c.isalnum() or c in ("_", "-") else "_" for c in name)
    name = re.sub(r"[^a-z0-9_-]", "_", name)
    # Enforce length constraints
    name = name[:63] if len(name) > 63 else name
    name = name.strip("_-")
    return name if len(name) >= 3 else f"{name}col".strip("_-")


def get_or_create_collection(company_name: str) -> chromadb.Collection:
    """
    Get or create a ChromaDB collection for the given company.

    Args:
        company_name: Human-readable company name.

    Returns:
        ChromaDB Collection instance.
    """
    client = get_chroma_client()
    col_name = _collection_name(company_name)
    collection = client.get_or_create_collection(
        name=col_name,
        metadata={
            "company": company_name,
            "hnsw:space": "cosine",  # cosine distance – best for sentence-transformers
        },
    )
    return collection


def list_collections() -> list[str]:
    """
    List all company names that have a ChromaDB collection.

    Returns:
        Sorted list of human-readable company names.
    """
    client = get_chroma_client()
    collections = client.list_collections()
    names = []
    prefix = settings.CHROMA_COLLECTION_PREFIX + "_"
    for col in collections:
        col_name = col if isinstance(col, str) else col.name
        if col_name.startswith(prefix):
            # Skip empty collections so deleted companies do not show up in UI.
            try:
                collection = client.get_collection(name=col_name)
                if collection.count() == 0:
                    continue
            except Exception:
                continue

            # Convert slug back to title-case
            slug = col_name[len(prefix) :]
            readable = slug.replace("_", " ").title()
            names.append(readable)
    return sorted(names)


# ---------------------------------------------------------------------------
# PDF loading and chunking
# ---------------------------------------------------------------------------


def load_pdf(file_path: str | Path) -> list[Document]:
    """
    Load a PDF file and extract text per page with metadata.

    Args:
        file_path: Path to the PDF file.

    Returns:
        List of Document objects with page content and metadata.
    """
    file_path = str(file_path)
    loader = PyMuPDFLoader(file_path)
    documents = loader.load()

    # Enrich metadata
    filename = os.path.basename(file_path)
    for doc in documents:
        doc.metadata["source_file"] = filename
        doc.metadata["file_path"] = file_path

    return documents


def chunk_documents(
    docs: list[Document],
    chunk_size: Optional[int] = None,
    chunk_overlap: Optional[int] = None,
) -> list[Document]:
    """
    Split documents into smaller chunks for embedding.

    Args:
        docs: List of Document objects to chunk.
        chunk_size: Size of each chunk (defaults to config).
        chunk_overlap: Overlap between chunks (defaults to config).

    Returns:
        List of chunked Document objects.
    """
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=chunk_size or settings.CHUNK_SIZE,
        chunk_overlap=chunk_overlap or settings.CHUNK_OVERLAP,
        length_function=len,
        separators=["\n\n", "\n", ". ", " ", ""],
    )
    return text_splitter.split_documents(docs)


# ---------------------------------------------------------------------------
# ChromaDB ingestion
# ---------------------------------------------------------------------------


def add_chunks_to_collection(
    collection: chromadb.Collection,
    chunks: list[Document],
    company_name: str,
) -> None:
    """
    Embed document chunks and upsert them into a ChromaDB collection.

    Args:
        collection: ChromaDB collection to add documents to.
        chunks: List of chunked Document objects.
        company_name: Company name for metadata tagging.
    """
    if not chunks:
        return

    model = get_embedding_model()
    texts = [chunk.page_content for chunk in chunks]

    # Embed in one batch
    embeddings = model.encode(texts, show_progress_bar=False).tolist()

    # Build IDs, metadata, and documents for ChromaDB
    existing_count = collection.count()
    ids = []
    metadatas = []
    documents = []

    for i, chunk in enumerate(chunks):
        chunk_id = (
            f"{company_name.lower().replace(' ', '_')}_chunk_{existing_count + i}"
        )
        ids.append(chunk_id)

        meta = {
            "company": company_name,
            "source_file": chunk.metadata.get("source_file", "Unknown"),
            "page": chunk.metadata.get("page", -1),
        }
        metadatas.append(meta)
        documents.append(chunk.page_content)

    # Upsert into ChromaDB
    collection.add(
        ids=ids,
        embeddings=embeddings,
        metadatas=metadatas,
        documents=documents,
    )
    print(f"Added {len(chunks)} chunks to collection for '{company_name}'.")


def ingest_pdf(
    file_path: str | Path,
    company_name: str,
) -> chromadb.Collection:
    """
    Full ingestion pipeline: load PDF → chunk → embed → store in ChromaDB.

    Args:
        file_path: Path to the PDF file.
        company_name: Name to use for the ChromaDB collection.

    Returns:
        ChromaDB Collection with the indexed document.
    """
    # Load
    docs = load_pdf(file_path)

    # Add company metadata
    for doc in docs:
        doc.metadata["company"] = company_name

    # Chunk
    chunks = chunk_documents(docs)

    # Get or create collection and add chunks
    collection = get_or_create_collection(company_name)
    add_chunks_to_collection(collection, chunks, company_name)

    return collection
