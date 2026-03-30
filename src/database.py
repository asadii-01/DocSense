"""
Database configuration and session management.
"""
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from src.config import settings
# Ensure data directory exists
settings.DATA_DIR.mkdir(parents=True, exist_ok=True)
db_path = settings.DATA_DIR / "docsense.db"
# Use absolute path for SQLAlchemy SQLite URL on Windows
SQLITE_URL = f"sqlite:///{db_path.absolute()}"
engine = create_engine(
    SQLITE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()
def get_db():
    """Dependency to get a DB session."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()