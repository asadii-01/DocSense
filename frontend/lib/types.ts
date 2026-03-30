/**
 * DocSense TypeScript Types
 * Shared interfaces for the frontend-backend API contract.
 */

export interface Source {
  company: string;
  source_file: string;
  page: number | string;
  snippet: string;
}

export interface AskResponse {
  answer: string;
  sources: Source[];
  confidence_hint?: string;
  confidence_score?: number;
}

export interface SelectResponse {
  success: boolean;
  message: string;
  company?: string;
}

export interface IngestResponse {
  success: boolean;
  message: string;
  company?: string;
}

export interface CompanyListResponse {
  companies: string[];
}

export interface ResetResponse {
  success: boolean;
  message: string;
}

export interface HealthResponse {
  status: "healthy" | "degraded";
  issues: string[];
  active_sessions: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
  confidence_score?: number;
  confidence_hint?: string;
  timestamp: Date;
}
