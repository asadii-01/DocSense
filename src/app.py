"""
DocSense App Orchestrator
Core application class that integrates all RAG pipeline modules.
Manages company selection, document ingestion, and query routing.
Uses ChromaDB for persistent vector storage and sentence-transformers for embeddings.
"""

import os
from pathlib import Path
from typing import Optional

import chromadb

from src.config import settings
from src.ingestor import (
    ingest_pdf,
    get_or_create_collection,
    list_collections,
)
from src.retriever import (
    query_collection,
    results_to_documents,
    results_to_documents_with_scores,
    extract_sources,
    format_docs,
)
from src.chain import build_rag_chain, run_chain, get_memory


# Mapping of pre-loaded company names to their PDF filenames
PRELOADED_COMPANIES = {
    "OpenAI": ["openai_terms.pdf"],
    "Google": ["google_privacy.pdf"],
    "Apple": ["apple_guidelines.pdf"],
    "Microsoft": ["microsoft_tos.pdf"],
    "Meta": ["meta_data_policy.pdf"],
}


class DocSenseApp:
    """
    Main application orchestrator for a single user session.
    Manages ChromaDB collection selection, RAG chain, and conversation memory.
    """

    def __init__(self):
        self.memory = get_memory()
        self.current_company: Optional[str] = None
        self.current_collection: Optional[chromadb.Collection] = None
        self.chain = None

    def get_available_companies(self) -> list[str]:
        """Return list of companies with available ChromaDB collections."""
        return list_collections()

    def select_company(self, company_name: str) -> bool:
        """
        Activate a company's ChromaDB collection.

        Args:
            company_name: Name of the company to select.

        Returns:
            True if successful, False if collection not found or empty.
        """
        available = self.get_available_companies()

        # Try exact match first, then case-insensitive
        matched_name = None
        for name in available:
            if name == company_name:
                matched_name = name
                break
        if not matched_name:
            for name in available:
                if name.lower() == company_name.lower():
                    matched_name = name
                    break

        if not matched_name:
            return False

        collection = get_or_create_collection(matched_name)
        if collection.count() == 0:
            return False

        self.current_company = matched_name
        self.current_collection = collection
        self._rebuild_chain()
        self.reset_memory()
        return True

    def ingest_document(self, file_path: str | Path, company_name: Optional[str] = None) -> str:
        """
        Ingest a user-uploaded PDF document into ChromaDB.

        Args:
            file_path: Path to the PDF file.
            company_name: Optional company name (defaults to filename).

        Returns:
            The company name used for indexing.
        """
        if not company_name:
            company_name = Path(file_path).stem.replace("_", " ").title()

        collection = ingest_pdf(file_path, company_name)

        self.current_company = company_name
        self.current_collection = collection
        self._rebuild_chain()
        self.reset_memory()

        return company_name

    def ask(self, question: str) -> dict:
        """
        Process a user question through the RAG pipeline.

        Args:
            question: User's natural language question.

        Returns:
            Dictionary with 'answer', 'sources', and 'confidence_hint'.
        """
        if not self.current_collection or not self.chain:
            return {
                "answer": "No document is currently selected. Please select a company or upload a PDF first.",
                "sources": [],
                "confidence_hint": None,
            }

        # Get answer from the chain
        answer = run_chain(self.chain, question, self.memory)

        # Get source documents with scores for citations
        results = query_collection(question, self.current_collection)
        docs_with_scores = results_to_documents_with_scores(results)
        docs = [doc for doc, _ in docs_with_scores]
        sources = extract_sources(docs)

        # Calculate confidence based on similarity scores
        # similarity is 0-1 (higher = better)
        scores = [score for _, score in docs_with_scores]
        avg_similarity = sum(scores) / len(scores) if scores else 0
        confidence = round(avg_similarity * 100, 1)

        confidence_hint = None
        if confidence < 50:
            confidence_hint = "⚠️ Note: The retrieved context had low relevance scores. This answer may be incomplete."

        return {
            "answer": answer,
            "sources": sources,
            "confidence_hint": confidence_hint,
            "confidence_score": confidence,
        }

    def reset_memory(self):
        """Clear conversation memory for the current session."""
        self.memory = get_memory()
        if self.current_collection:
            self._rebuild_chain()

    def _rebuild_chain(self):
        """Rebuild the RAG chain with the current collection and fresh memory."""
        if self.current_collection:
            collection = self.current_collection

            def context_retriever(question: str) -> str:
                """Retrieve and format context from ChromaDB."""
                results = query_collection(question, collection)
                docs = results_to_documents(results)
                return format_docs(docs)

            self.chain = build_rag_chain(context_retriever, self.memory)
