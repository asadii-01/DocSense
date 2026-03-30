"""
DocSense Session Manager
Server-side session storage mapping user IDs to DocSenseApp instances.
"""

from sqlalchemy.orm import Session as DBSession

from src.app import DocSenseApp
from src.models_db import User
from src.chain import load_memory_from_dict, dump_memory_to_dict


class SessionStore:
    """
    Manages server-side RAG sessions for each logged-in user.
    """

    def __init__(self):
        self._sessions: dict[int, DocSenseApp] = {}

    def get_or_create(self, db: DBSession, user: User) -> DocSenseApp:
        """
        Get an existing session or create a new one, loading state from DB
        """
        if user.id in self._sessions:
            return self._sessions[user.id]

        # Create new session and restore state from user profile
        app = DocSenseApp()

        # Load chat history
        if user.chat_history:
            app.memory = load_memory_from_dict(user.chat_history)

        # Select company if previously selected
        if user.selected_company:
            app.select_company(user.selected_company)

        self._sessions[user.id] = app
        return app

    def save_state(self, db: DBSession, user: User, app: DocSenseApp):
        """Save the in-memory state back to the user's DB profile."""
        if user.id in self._sessions:
            user.selected_company = app.current_company
            user.chat_history = dump_memory_to_dict(app.memory)
            db.commit()

    def remove(self, user_id: int) -> bool:
        """Remove a session from memory."""
        if user_id in self._sessions:
            del self._sessions[user_id]
            return True
        return False

    def count(self) -> int:
        """Return the number of active loaded sessions in memory."""
        return len(self._sessions)


# Singleton session store
session_store = SessionStore()
