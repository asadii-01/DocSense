"""
SQLAlchemy database models for DocSense backend.
"""

from sqlalchemy import Column, Integer, String, JSON
from src.database import Base


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String, nullable=False)
    role = Column(String, nullable=True)
    user_company = Column(String, nullable=True)
    company_department = Column(String, nullable=True)
    location = Column(String, nullable=True)
    preferences = Column(JSON, nullable=True)

    # Store RAG session state on the user account
    selected_company = Column(String, nullable=True)
    chat_history = Column(JSON, nullable=True)
