/**
 * DocSense API Client
 * Typed fetch wrapper for all backend endpoints.
 */

import type {
  AskResponse,
  SelectResponse,
  IngestResponse,
  CompanyListResponse,
  ResetResponse,
  HealthResponse,
  LoginRequest,
  SignupRequest,
  AuthToken,
  UserResponse,
  UserUpdateRequest,
  PreferencesUpdateRequest,
  PreferencesResponse,
  DocumentListResponse,
  DocumentDetailResponse,
  DocumentPdfLinkResponse,
} from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const AUTH_TOKEN_KEY = "docsense_access_token";
const AUTH_COOKIE_KEY = "docsense_access_token";

function buildCookie(token: string): string {
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";
  return `${AUTH_COOKIE_KEY}=${encodeURIComponent(token)}; Path=/; Max-Age=${60 * 60 * 24 * 7}; SameSite=Lax${secure}`;
}

function clearCookie(): string {
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";
  return `${AUTH_COOKIE_KEY}=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
}

// Generate a unique session ID per browser tab
let sessionId: string | null = null;
function getSessionId(): string {
  if (!sessionId) {
    if (typeof window !== "undefined") {
      sessionId =
        sessionStorage.getItem("docsense_session_id") ||
        crypto.randomUUID();
      sessionStorage.setItem("docsense_session_id", sessionId);
    } else {
      sessionId = crypto.randomUUID();
    }
  }
  return sessionId;
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function setAuthToken(token: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(AUTH_TOKEN_KEY, token);
  document.cookie = buildCookie(token);
}

export function clearAuthToken(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_TOKEN_KEY);
  document.cookie = clearCookie();
}

export function logout(): void {
  if (typeof window === "undefined") return;
  clearAuthToken();
  sessionStorage.removeItem("docsense_session_id");
  sessionId = null;
}

async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const existingHeaders = (options.headers as Record<string, string>) || {};
  const headers: Record<string, string> = {
    "X-Session-Id": getSessionId(),
    ...existingHeaders,
  };

  const token = getAuthToken();
  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  // Only set Content-Type for non-FormData requests
  if (!(options.body instanceof FormData) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(error.detail || `API error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

/** GET /api/companies — List available companies */
export async function getCompanies(): Promise<CompanyListResponse> {
  return apiFetch<CompanyListResponse>("/api/companies");
}

/** POST /api/select — Activate a company's vector store */
export async function selectCompany(company: string): Promise<SelectResponse> {
  return apiFetch<SelectResponse>("/api/select", {
    method: "POST",
    body: JSON.stringify({ company }),
  });
}

/** POST /api/ingest — Upload and index a PDF */
export async function ingestDocument(
  file: File,
  companyName?: string
): Promise<IngestResponse> {
  const formData = new FormData();
  formData.append("file", file);
  if (companyName) {
    formData.append("company_name", companyName);
  }

  return apiFetch<IngestResponse>("/api/ingest", {
    method: "POST",
    body: formData,
  });
}

/** POST /api/ask — Submit question, get answer + sources */
export async function askQuestion(question: string): Promise<AskResponse> {
  return apiFetch<AskResponse>("/api/ask", {
    method: "POST",
    body: JSON.stringify({ question }),
  });
}

/** POST /api/reset — Clear session memory */
export async function resetSession(): Promise<ResetResponse> {
  return apiFetch<ResetResponse>("/api/reset", {
    method: "POST",
  });
}

/** GET /api/health — Health check */
export async function healthCheck(): Promise<HealthResponse> {
  return apiFetch<HealthResponse>("/api/health");
}

/** POST /api/auth/register - Create user account */
export async function signup(payload: SignupRequest): Promise<UserResponse> {
  return apiFetch<UserResponse>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/** POST /api/auth/token - Exchange credentials for JWT */
export async function login(payload: LoginRequest): Promise<AuthToken> {
  const body = new URLSearchParams();
  body.set("username", payload.username);
  body.set("password", payload.password);

  return apiFetch<AuthToken>("/api/auth/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });
}

/** GET /api/auth/me - Current user profile */
export async function getCurrentUser(): Promise<UserResponse> {
  return apiFetch<UserResponse>("/api/auth/me");
}

/** PATCH /api/auth/me - Update current user profile */
export async function updateCurrentUser(
  payload: UserUpdateRequest
): Promise<UserResponse> {
  return apiFetch<UserResponse>("/api/auth/me", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

/** PATCH /api/auth/preferences - Update current user preferences */
export async function updatePreferences(
  payload: PreferencesUpdateRequest
): Promise<PreferencesResponse> {
  return apiFetch<PreferencesResponse>("/api/auth/preferences", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

/** GET /api/documents - List available documents */
export async function getDocuments(): Promise<DocumentListResponse> {
  return apiFetch<DocumentListResponse>("/api/documents");
}

/** GET /api/documents/{id} - Document detail */
export async function getDocumentById(
  documentId: string
): Promise<DocumentDetailResponse> {
  return apiFetch<DocumentDetailResponse>(
    `/api/documents/${encodeURIComponent(documentId)}`
  );
}

/** GET /api/documents/{id}/pdf-link - Mint signed PDF URL */
export async function getDocumentPdfLink(
  documentId: string
): Promise<DocumentPdfLinkResponse> {
  return apiFetch<DocumentPdfLinkResponse>(
    `/api/documents/${encodeURIComponent(documentId)}/pdf-link`
  );
}

/** DELETE /api/documents/{id} - Delete a document/policy */
export async function deleteDocument(documentId: string): Promise<{ success: boolean; message: string }> {
  return apiFetch<{ success: boolean; message: string }>(
    `/api/documents/${encodeURIComponent(documentId)}`,
    {
      method: "DELETE",
    }
  );
}

/** PUT /api/documents/{id} - Update a document/policy metadata */
export async function updateDocument(
  documentId: string,
  company: string,
  category: string
): Promise<{ success: boolean; message: string }> {
  return apiFetch<{ success: boolean; message: string }>(
    `/api/documents/${encodeURIComponent(documentId)}`,
    {
      method: "PUT",
      body: JSON.stringify({ company, category }),
    }
  );
}
