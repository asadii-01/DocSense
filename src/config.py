"""
DocSense Configuration Module
Loads environment variables and provides centralized config access.
"""

import os
from pathlib import Path
from dotenv import load_dotenv

# Load .env file from project root
PROJECT_ROOT = Path(__file__).parent.parent
load_dotenv(PROJECT_ROOT / ".env")


class Settings:
    """Application settings loaded from environment variables."""

    # API Keys
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")

    # LLM Configuration
    LLM_MODEL: str = os.getenv("LLM_MODEL", "llama-3.1-8b-instant")

    # Embedding Model (local sentence-transformers)
    EMBEDDING_MODEL: str = os.getenv(
        "EMBEDDING_MODEL", "sentence-transformers/all-MiniLM-L6-v2"
    )

    # RAG Pipeline
    CHUNK_SIZE: int = int(os.getenv("CHUNK_SIZE", "800"))
    CHUNK_OVERLAP: int = int(os.getenv("CHUNK_OVERLAP", "100"))
    TOP_K: int = int(os.getenv("TOP_K", "5"))

    # Memory
    MEMORY_WINDOW_SIZE: int = int(os.getenv("MEMORY_WINDOW_SIZE", "5"))

    # Paths
    DATA_DIR: Path = PROJECT_ROOT / "data"
    PRELOADED_DIR: Path = DATA_DIR / "preloaded"
    UPLOADS_DIR: Path = DATA_DIR / "user_uploads"
    CHROMA_DB_DIR: Path = PROJECT_ROOT / "chroma_db"

    # ChromaDB
    CHROMA_COLLECTION_PREFIX: str = os.getenv("CHROMA_COLLECTION_PREFIX", "docsense")

    # Server
    BACKEND_PORT: int = int(os.getenv("BACKEND_PORT", "8000"))
    FRONTEND_URL: str = os.getenv("FRONTEND_URL", "http://localhost:3000")

    # System Prompt
    SYSTEM_PROMPT: str = """You are a precise and helpful corporate policy expert.
Your job is to answer questions using ONLY the provided policy document context.
If the answer is not clearly contained in the context, say:
"I could not find a clear answer in the provided policy documents."
Always cite the section or page number if available.
Think step-by-step before providing your final answer."""

    def __init__(self):
        """Ensure required directories exist."""
        self.PRELOADED_DIR.mkdir(parents=True, exist_ok=True)
        self.UPLOADS_DIR.mkdir(parents=True, exist_ok=True)
        self.CHROMA_DB_DIR.mkdir(parents=True, exist_ok=True)

    def validate(self) -> list[str]:
        """Validate configuration and return list of issues."""
        issues = []
        if not self.GROQ_API_KEY or self.GROQ_API_KEY == "gsk-your-api-key-here":
            issues.append("GROQ_API_KEY is not set. Please set it in your .env file.")
        return issues


settings = Settings()
