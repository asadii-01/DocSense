# DocSense — Frontend

The Next.js 16 frontend for **DocSense**, an AI-powered corporate policy and compliance assistant. Built with React 19, Tailwind CSS v4, and the custom **"Digital Arboretum"** design system.

---

## Tech Stack

| Technology       | Version | Purpose                            |
|------------------|---------|------------------------------------|
| Next.js          | 16.2    | App Router framework               |
| React            | 19.2    | UI library                         |
| TypeScript       | 5.x     | Type-safe development              |
| Tailwind CSS     | 4.x     | Utility-first styling              |
| Lucide React     | 1.x     | Icon library                       |
| React Icons      | 5.x     | Extended icon sets (Material, etc.)|

---

## Getting Started

### Prerequisites

- **Node.js** 20+
- Backend server running at `http://localhost:8000` (see [root README](../README.md))

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command           | Description                          |
|--------------------|--------------------------------------|
| `npm run dev`      | Start development server (hot reload)|
| `npm run build`    | Create production build              |
| `npm run start`    | Serve production build               |
| `npm run lint`     | Run ESLint                           |

---

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx                  # Root layout (fonts, sidebar, upload modal)
│   ├── page.tsx                    # Landing page (public)
│   ├── globals.css                 # Design system tokens & global styles
│   │
│   ├── login/                      # Login page
│   │   └── page.tsx
│   ├── signup/                     # Registration page
│   │   └── page.tsx
│   │
│   ├── dashboard/                  # Dashboard (protected)
│   │   ├── page.tsx
│   │   └── components/
│   │       ├── WelcomeHero.tsx     # Personalized welcome section
│   │       ├── StatCards.tsx       # Document & company stats
│   │       ├── QuickActions.tsx    # Navigation shortcuts
│   │       ├── RecentDocuments.tsx # Latest indexed documents
│   │       ├── CompanyOverview.tsx # Company list overview
│   │       ├── SystemStatus.tsx    # Backend health status
│   │       └── TopNav.tsx          # Dashboard top navigation
│   │
│   ├── assistant/                  # AI Chat Assistant (protected)
│   │   └── page.tsx
│   │
│   ├── policy-library/             # Document Library with CRUD (protected)
│   │   └── page.tsx
│   │
│   ├── document-viewer/            # Full-text document viewer (protected)
│   │   └── page.tsx
│   │
│   ├── settings/                   # User profile & preferences (protected)
│   │   └── page.tsx
│   │
│   ├── components/                 # Shared components
│   │   ├── Sidebar.tsx             # App-wide sidebar navigation
│   │   ├── ChatWindow.tsx          # Chat message list
│   │   ├── ChatInput.tsx           # Message input box
│   │   ├── MessageBubble.tsx       # Individual chat message
│   │   ├── SourcePanel.tsx         # Source citation panel
│   │   ├── PolicyCard.tsx          # Document card for library view
│   │   ├── UploadModal.tsx         # PDF upload dialog
│   │   ├── ModifyPolicyModal.tsx   # Edit document metadata dialog
│   │   └── AuthFooter.tsx          # Login/signup footer links
│   │
│   └── contexts/
│       └── UploadModalContext.tsx   # Global upload modal state
│
├── lib/
│   ├── apiClient.ts                # Backend API client (fetch wrapper)
│   └── types.ts                    # Shared TypeScript interfaces
│
├── middleware.ts                   # Route protection (auth guard)
├── public/                         # Static assets
├── next.config.ts                  # Next.js configuration
├── tsconfig.json                   # TypeScript configuration
└── package.json
```

---

## Pages

### Public

| Route     | Page          | Description                                       |
|-----------|---------------|---------------------------------------------------|
| `/`       | Landing       | Marketing page with hero, features, testimonials  |
| `/login`  | Login         | Sign in with username/password                    |
| `/signup` | Signup        | Create account with profile details               |

### Protected (requires authentication)

| Route              | Page             | Description                                    |
|--------------------|------------------|------------------------------------------------|
| `/dashboard`       | Dashboard        | Overview stats, quick actions, recent docs     |
| `/assistant`       | AI Assistant     | RAG-powered chat with source citations         |
| `/policy-library`  | Policy Library   | Browse, upload, edit, and delete documents     |
| `/document-viewer` | Document Viewer  | Read full document text and access original PDF|
| `/settings`        | Settings         | Edit profile, company info, and preferences    |

---

## Authentication

Auth is handled via JWT tokens stored in cookies:

1. On login/signup, the backend returns an `access_token`
2. The token is stored as a `docsense_access_token` cookie
3. `middleware.ts` guards all protected routes — unauthenticated users are redirected to `/login`
4. `apiClient.ts` reads the cookie and attaches a `Bearer` token to all API requests

---

## Design System — "The Digital Arboretum"

The UI is themed with a custom design system defined in `globals.css`:

### Color Palette

| Token                | Value       | Usage                              |
|----------------------|-------------|-------------------------------------|
| `--primary`          | `#003527`   | Deep forest green — headings, CTAs  |
| `--primary-container`| `#064e3b`   | Darker accents, sidebar active      |
| `--secondary`        | `#006c49`   | Supporting green — links, badges    |
| `--surface`          | `#f8f9fb`   | Page backgrounds                    |
| `--on-surface`       | `#191c1e`   | Body text                           |
| `--error`            | `#ba1a1a`   | Error states                        |
| `--success`          | `#2e7d32`   | Success states                      |

### Typography

| Font      | CSS Variable       | Usage                   |
|-----------|---------------------|-------------------------|
| Manrope   | `--font-manrope`    | Headings & display text |
| Inter     | `--font-inter`      | Body text & UI labels   |

### Utility Classes

| Class                    | Effect                              |
|--------------------------|-------------------------------------|
| `.animate-fade-in`        | Fade up on mount (0.4s)            |
| `.animate-slide-left`     | Slide in from left (0.3s)          |
| `.animate-slide-right`    | Slide in from right (0.3s)         |
| `.animate-pulse-subtle`   | Gentle breathing opacity           |
| `.shadow-ambient`         | Soft green-tinted shadow           |
| `.shadow-ambient-lg`      | Larger ambient shadow              |
| `.glass`                  | Frosted glass backdrop effect      |
| `.gradient-primary`       | 135° primary gradient              |

---

## API Client

All backend communication goes through `lib/apiClient.ts`, which provides typed functions:

```typescript
// Auth
login(username, password)        → AuthToken
signup(data)                     → UserResponse
getMe()                          → UserResponse
updateMe(data)                   → UserResponse
updatePreferences(data)          → PreferencesResponse

// Documents
listDocuments()                  → DocumentListResponse
getDocument(id)                  → DocumentDetailResponse
deleteDocument(id)               → void
updateDocument(id, data)         → void
getDocumentPdfLink(id)           → DocumentPdfLinkResponse

// Companies
listCompanies()                  → CompanyListResponse
selectCompany(company)           → SelectResponse

// RAG
askQuestion(question)            → AskResponse
ingestDocument(file, company?)   → IngestResponse
resetSession()                   → ResetResponse

// System
healthCheck()                    → HealthResponse
```

---

## Environment

The frontend connects to the backend at `http://localhost:8000` by default. To change this, update the base URL in `lib/apiClient.ts`.

No `.env` file is required for the frontend — all configuration is in the backend.

---

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs)
- [React 19 Docs](https://react.dev)
