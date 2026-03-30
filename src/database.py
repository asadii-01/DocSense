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


def ensure_user_table_columns():
    """Apply lightweight additive schema updates for existing SQLite DBs."""
    with engine.connect() as conn:
        rows = conn.exec_driver_sql("PRAGMA table_info(users)").fetchall()
        if not rows:
            return

        columns = {row[1] for row in rows}
        if "preferences" not in columns:
            conn.exec_driver_sql("ALTER TABLE users ADD COLUMN preferences JSON")
            conn.commit()


def get_db():
    """Dependency to get a DB session."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()