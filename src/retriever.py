"""
DocSense Retriever Module
Wraps ChromaDB collections with retrieval, formatting, and scoring utilities.
"""

from typing import Optional

import chromadb
from langchain_core.documents import Document

from src.config import settings
from src.ingestor import get_embedding_model


def query_collection(
    query: str,
    collection: chromadb.Collection,
    k: Optional[int] = None,
) -> dict:
    """
    Query a ChromaDB collection with a text query.

    Args:
        query: Search query string.
        collection: ChromaDB collection to search.
        k: Number of top results to retrieve (defaults to config TOP_K).

    Returns:
        ChromaDB query result dict with keys: ids, documents, metadatas, distances.
    """
    k = k or settings.TOP_K
    model = get_embedding_model()
    query_embedding = model.encode([query]).tolist()

    results = collection.query(
        query_embeddings=query_embedding,
        n_results=k,
        include=["documents", "metadatas", "distances"],
    )
    return results


def results_to_documents(results: dict) -> list[Document]:
    """
    Convert ChromaDB query results into LangChain Document objects.

    Args:
        results: ChromaDB query result dict.

    Returns:
        List of LangChain Document objects with metadata.
    """
    documents = []
    if not results or not results.get("documents"):
        return documents

    # ChromaDB returns nested lists (one per query); we always send one query
    docs_list = results["documents"][0]
    meta_list = (
        results["metadatas"][0] if results.get("metadatas") else [{}] * len(docs_list)
    )

    for content, meta in zip(docs_list, meta_list):
        documents.append(Document(page_content=content, metadata=meta))

    return documents


def results_to_documents_with_scores(results: dict) -> list[tuple[Document, float]]:
    """
    Convert ChromaDB query results into (Document, score) tuples.

    ChromaDB cosine distance: 0 = identical, 2 = opposite.
    We convert to a similarity score: similarity = 1 - (distance / 2)

    Args:
        results: ChromaDB query result dict.

    Returns:
        List of (Document, similarity_score) tuples.
    """
    pairs = []
    if not results or not results.get("documents"):
        return pairs

    docs_list = results["documents"][0]
    meta_list = (
        results["metadatas"][0] if results.get("metadatas") else [{}] * len(docs_list)
    )
    dist_list = (
        results["distances"][0] if results.get("distances") else [1.0] * len(docs_list)
    )

    for content, meta, distance in zip(docs_list, meta_list, dist_list):
        doc = Document(page_content=content, metadata=meta)
        # Convert cosine distance to 0-1 similarity
        similarity = max(0.0, 1.0 - (distance / 2.0))
        pairs.append((doc, similarity))

    return pairs


def format_docs(docs: list[Document]) -> str:
    """
    Format retrieved documents into a context string with source citations.

    Args:
        docs: List of retrieved Document objects.

    Returns:
        Formatted context string with citations.
    """
    if not docs:
        return "No relevant context found."

    formatted_parts = []
    for i, doc in enumerate(docs, 1):
        source = doc.metadata.get("source_file", "Unknown")
        page = doc.metadata.get("page", "N/A")
        company = doc.metadata.get("company", "Unknown")

        page_display = page + 1 if isinstance(page, int) and page >= 0 else page
        header = f"[Source {i}: {company} — {source}, Page {page_display}]"
        formatted_parts.append(f"{header}\n{doc.page_content}")

    return "\n\n---\n\n".join(formatted_parts)


def extract_sources(docs: list[Document]) -> list[dict]:
    """
    Extract source metadata from retrieved documents for citation display.

    Args:
        docs: List of retrieved Document objects.

    Returns:
        List of source dictionaries with company, file, page info.
    """
    sources = []
    seen = set()

    for doc in docs:
        source_file = doc.metadata.get("source_file", "Unknown")
        page = doc.metadata.get("page", "N/A")
        company = doc.metadata.get("company", "Unknown")

        # Create a unique key to avoid duplicate citations
        key = f"{company}:{source_file}:{page}"
        if key not in seen:
            seen.add(key)
            sources.append(
                {
                    "company": company,
                    "source_file": source_file,
                    "page": page + 1 if isinstance(page, int) and page >= 0 else page,
                    "snippet": doc.page_content[:200] + "..."
                    if len(doc.page_content) > 200
                    else doc.page_content,
                }
            )

    return sources
