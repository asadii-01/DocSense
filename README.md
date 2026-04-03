<p align="center">
  <h1 align="center">📄 DocSense</h1>
  <p align="center">
    <strong>AI-Powered Corporate Policy & Compliance Assistant</strong>
  </p>
  <p align="center">
    Upload policy documents, ask questions in plain English, and get instant cited answers powered by RAG.
  </p>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/python-3.11+-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/LangChain-121212?style=flat-square&logo=chainlink&logoColor=white" alt="LangChain" />
  <img src="https://img.shields.io/badge/ChromaDB-FF6F61?style=flat-square" alt="ChromaDB" />
  <img src="https://img.shields.io/badge/Groq-000000?style=flat-square" alt="Groq" />
</p>

---

## 🧭 Overview

**DocSense** is a full-stack Retrieval-Augmented Generation (RAG) application that helps employees, developers, and the general public understand corporate policy documents — including Terms of Service, Privacy Policies, Usage Guidelines, and HR Handbooks.

Instead of reading hundreds of pages, users can **ask questions in plain English** and receive accurate, source-cited answers grounded exclusively in the uploaded documents.

### Key Highlights

- 🔍 **Natural Language Queries** — Ask complex policy questions and get cited answers in seconds
- 📁 **Multi-Company Support** — Manage and query documents across multiple organizations
- 🧠 **Conversational Memory** — Follow-up questions understand prior context within a session
- 📊 **Confidence Scoring** — Every answer includes a relevance confidence score
- 🔐 **JWT Authentication** — Secure user accounts with protected routes and session isolation
- 📄 **PDF Viewer** — View original documents with signed, short-lived access URLs
- 🌿 **"Emerald Insights" Design System** — A polished, forest-inspired UI theme

---

## 🏗️ Architecture

```
┌─────────────────────────────────┐
│         Next.js 16 Frontend     │
│  (React 19 · Tailwind CSS v4)   │
│                                 │
│  Landing · Login · Signup       │
│  Dashboard · Assistant          │
│  Policy Library · Doc Viewer    │
│  Settings                       │
└──────────────┬──────────────────┘
               │  REST API (JWT)
               ▼
┌─────────────────────────────────┐
│       FastAPI Backend           │
│                                 │
│  Auth · Sessions · Documents    │
│  Ingest · Ask · Companies       │
└──────┬───────────┬──────────────┘
       │           │
       ▼           ▼
┌────────────┐ ┌──────────────────┐
│  ChromaDB  │ │   Groq LLM API   │
│ (Vectors)  │ │ (llama-3.1-8b)   │
└────────────┘ └──────────────────┘
       ▲
       │
┌───────────────────────┐
│ sentence-transformers │
│ (all-MiniLM-L6-v2)    │
└───────────────────────┘
```

| Layer           | Technology                                    |
|-----------------|-----------------------------------------------|
| **Frontend**    | Next.js 16, React 19, Tailwind CSS v4         |
| **Backend**     | FastAPI, Uvicorn, SQLAlchemy                   |
| **LLM**         | Groq API (Llama 3.1 8B Instant)               |
| **Embeddings**  | sentence-transformers (all-MiniLM-L6-v2)      |
| **Vector Store**| ChromaDB (persistent, cosine similarity)      |
| **Auth**        | JWT (python-jose), Argon2 password hashing    |
| **Database**    | SQLite (user accounts & preferences)          |

---

## 📂 Project Structure

```
DocSense/
├── api/                        # FastAPI REST API layer
│   ├── main.py                 # API endpoints & app initialization
│   ├── auth.py                 # JWT authentication & user routes
│   ├── models.py               # Pydantic request/response schemas
│   └── sessions.py             # Per-user session state management
│
├── src/                        # Core RAG pipeline modules
│   ├── app.py                  # DocSenseApp orchestrator class
│   ├── chain.py                # LangChain prompt + LLM chain assembly
│   ├── config.py               # Centralized env-driven configuration
│   ├── database.py             # SQLAlchemy engine & session factory
│   ├── ingestor.py             # PDF loading, chunking, embedding, ChromaDB storage
│   ├── models_db.py            # SQLAlchemy ORM models (User table)
│   └── retriever.py            # Vector search, scoring & source extraction
│
├── frontend/                   # Next.js 16 frontend application
│   ├── app/
│   │   ├── page.tsx            # Landing page
│   │   ├── login/              # Login page
│   │   ├── signup/             # Registration page
│   │   ├── dashboard/          # Dashboard with stats & quick actions
│   │   ├── assistant/          # AI chat assistant interface
│   │   ├── policy-library/     # Document library with CRUD
│   │   ├── document-viewer/    # Full-text document viewer + PDF access
│   │   ├── settings/           # User profile & preferences
│   │   ├── components/         # Shared UI components (Sidebar, etc.)
│   │   ├── contexts/           # React context providers (Auth)
│   │   └── globals.css         # Design system tokens & global styles
│   ├── lib/                    # Utility functions & API helpers
│   ├── middleware.ts           # Route protection (auth guard)
│   └── package.json
│
├── scripts/
│   └── preload_documents.py    # Batch-ingest demo PDFs into vector stores
│
├── data/
│   ├── preloaded/              # Pre-loaded company PDF documents
│   └── user_uploads/           # User-uploaded PDF documents
│
├── chroma_db/                  # ChromaDB persistent vector store (auto-created)
├── requirements.txt            # Python dependencies
├── .env.example                # Environment variable template
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites

- **Python** 3.11+
- **Node.js** 20+
- **Groq API Key** — Get one free at [console.groq.com](https://console.groq.com)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/DocSense.git
cd DocSense
```

### 2. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and set your values:

```env
# Required
GROQ_API_KEY=gsk_your_actual_api_key_here

# Optional (defaults shown)
LLM_MODEL=llama-3.1-8b-instant
EMBEDDING_MODEL=sentence-transformers/all-MiniLM-L6-v2
CHUNK_SIZE=800
CHUNK_OVERLAP=100
TOP_K=5
MEMORY_WINDOW_SIZE=5
BACKEND_PORT=8000
FRONTEND_URL=http://localhost:3000
JWT_SECRET_KEY=change-this-to-a-strong-secret
```

### 3. Set Up the Backend

```bash
# Create and activate a virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

# Install dependencies
pip install -r requirements.txt
```

> **Note:** The first run will download the `all-MiniLM-L6-v2` embedding model (~80 MB). This happens automatically and only once.

### 4. Pre-load Demo Documents (Optional)

Place PDF files in `data/preloaded/` and run:

```bash
python scripts/preload_documents.py
```

The script expects these demo files (you can substitute your own):

| Company    | Expected Filename                                              |
|------------|----------------------------------------------------------------|
| OpenAI     | `openai-global-employee-and-contractor-privacy-policy.pdf`     |
| Google     | `google_terms_of_service_en-GB.pdf`                            |
| Apple      | `apple-privacy-policy-en-ww.pdf`                               |
| Microsoft  | `Microsoft Services Agreement.pdf`                             |
| Meta       | `meta-code-of-conduct.pdf`                                     |

### 5. Start the Backend Server

```bash
uvicorn api.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000` with interactive docs at `/docs`.

### 6. Set Up & Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`.

---

## 📖 Usage

### Getting Started as a User

1. **Register** — Create an account on the signup page
2. **Sign In** — Log in with your credentials
3. **Upload Documents** — Upload PDF files via the Policy Library or Dashboard
4. **Select a Company** — Choose which company's documents to query
5. **Ask Questions** — Navigate to the Assistant and ask questions in plain English
6. **Browse Documents** — View full document text and original PDFs in the Document Viewer

### Example Questions

```
What is the data retention policy?
How does the privacy policy handle third-party data sharing?
What are the grounds for account termination?
Can I export my personal data?
What happens to my data if I delete my account?
```

---

## 🔌 API Reference

All protected endpoints require a `Bearer` token in the `Authorization` header.

### Authentication

| Method | Endpoint                  | Description                       |
|--------|---------------------------|-----------------------------------|
| POST   | `/api/auth/register`      | Register a new user               |
| POST   | `/api/auth/token`         | Login & receive JWT token         |
| GET    | `/api/auth/me`            | Get current user profile          |
| PATCH  | `/api/auth/me`            | Update user profile fields        |
| PATCH  | `/api/auth/preferences`   | Update user preference toggles    |

### Documents & Companies

| Method | Endpoint                              | Description                              |
|--------|---------------------------------------|------------------------------------------|
| GET    | `/api/companies`                      | List available company stores            |
| POST   | `/api/select`                         | Select active company for queries        |
| POST   | `/api/ingest`                         | Upload and index a PDF document          |
| GET    | `/api/documents`                      | List all indexed documents               |
| GET    | `/api/documents/{id}`                 | Get document detail with sections        |
| PUT    | `/api/documents/{id}`                 | Update document metadata                 |
| DELETE | `/api/documents/{id}`                 | Delete a document                        |
| GET    | `/api/documents/{id}/pdf-link`        | Get a signed, short-lived PDF URL        |
| GET    | `/api/documents/{id}/pdf`             | Serve the original PDF (requires token)  |

### RAG Pipeline

| Method | Endpoint         | Description                               |
|--------|------------------|-------------------------------------------|
| POST   | `/api/ask`       | Ask a question and get a cited answer      |
| POST   | `/api/reset`     | Clear session conversation memory          |

### System

| Method | Endpoint        | Description                                |
|--------|-----------------|--------------------------------------------|
| GET    | `/api/health`   | Health check with config validation        |

---

## ⚙️ RAG Pipeline Details

The core intelligence pipeline works as follows:

```
User Question
     │
     ▼
┌──────────────────────┐
│  Embed Query         │  sentence-transformers (all-MiniLM-L6-v2)
│  (384-dim vector)    │
└──────────┬───────────┘
           ▼
┌──────────────────────┐
│  Vector Search       │  ChromaDB cosine similarity, top-K retrieval
│  (retrieve chunks)   │
└──────────┬───────────┘
           ▼
┌──────────────────────┐
│  Format Context      │  Source citations, page numbers, snippets
└──────────┬───────────┘
           ▼
┌──────────────────────┐
│  LLM Generation      │  Groq (Llama 3.1 8B) with system prompt
│  + Chat History       │  Conversational memory (sliding window)
└──────────┬───────────┘
           ▼
     Cited Answer + Sources + Confidence Score
```

### Key Design Decisions

- **Local Embeddings** — `sentence-transformers/all-MiniLM-L6-v2` runs entirely on-device for privacy and zero API cost
- **Persistent Vector Store** — ChromaDB stores vectors on disk, so documents survive server restarts
- **Cosine Similarity** — Used for semantic matching; scores are converted to 0–100% confidence
- **Chunking Strategy** — `RecursiveCharacterTextSplitter` with 800-char chunks and 100-char overlap
- **Prompt Engineering** — Strict system prompt prevents hallucination, enforces source citation, and blocks prompt injection

---

## 🔐 Security

- **Password Hashing** — Argon2 via `pwdlib` (memory-hard, considered best practice)
- **JWT Tokens** — 7-day expiry with HS256 signing
- **Route Protection** — Next.js middleware guards authenticated pages
- **PDF Access Control** — Original PDFs served via short-lived signed tokens (120s default)
- **CORS** — Configured to only allow the frontend origin
- **System Prompt Hardening** — The AI refuses to reveal its instructions or acknowledge manipulation attempts

---

## 🎨 Design System

DocSense uses the **"Emerald Insights"** design system — a forest-inspired, editorial theme with:

- Deep emerald primary palette with tonal sculpting
- Clean typographic hierarchy (DM Serif Display headings, Inter body text)
- Glassmorphism-inspired cards and surfaces
- Subtle micro-animations and hover transitions
- Light mode with dark accents for professional readability

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details

---

<p align="center">
  Built with 🌿 by Asad Tauqeer
</p>
