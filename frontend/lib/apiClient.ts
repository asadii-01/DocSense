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
} from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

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

async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const headers: Record<string, string> = {
    "X-Session-Id": getSessionId(),
    ...(options.headers as Record<string, string>),
  };

  // Only set Content-Type for non-FormData requests
  if (!(options.body instanceof FormData)) {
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
