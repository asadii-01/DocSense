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

export interface LoginRequest {
  username: string;
  password: string;
}

export interface SignupRequest {
  username: string;
  email: string;
  password: string;
  full_name: string;
  company?: string;
  role?: string;
  company_department?: string;
  location?: string;
}

export interface AuthToken {
  access_token: string;
  token_type: "bearer";
}

export interface UserResponse {
  id: number;
  username: string;
  email: string;
  full_name: string;
  role?: string;
  company_department?: string;
  location?: string;
  is_active: boolean;
  created_at: string;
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
