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
  user_company?: string;
  company_department?: string;
  role?: string;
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
  user_company?: string;
  company_department?: string;
  role?: string;
  location?: string;
  selected_company?: string;
  preferences?: UserPreferences;
}

export interface UserUpdateRequest {
  full_name?: string;
  email?: string;
  user_company?: string;
  company_department?: string;
  role?: string;
  location?: string;
}

export interface UserPreferences {
  twoFactor: boolean;
  emailNotifications: boolean;
  activityLog: boolean;
  analytics: boolean;
}

export interface PreferencesUpdateRequest {
  twoFactor?: boolean;
  emailNotifications?: boolean;
  activityLog?: boolean;
  analytics?: boolean;
}

export interface PreferencesResponse {
  preferences: UserPreferences;
}

export interface DocumentSummary {
  id: string;
  title: string;
  company: string;
  source_file: string;
  pages: number;
  size?: string;
  category: string;
  status: "compliant" | "review" | "risk" | "draft";
  last_modified?: string;
}

export interface DocumentListResponse {
  documents: DocumentSummary[];
}

export interface DocumentSection {
  id: number;
  title: string;
  content: string;
  page: number | string;
}

export interface DocumentDetailResponse {
  id: string;
  title: string;
  company: string;
  source_file: string;
  pages: number;
  size?: string;
  last_modified?: string;
  pdf_url?: string;
  pdf_url_expires_at?: string;
  sections: DocumentSection[];
}

export interface DocumentPdfLinkResponse {
  pdf_url: string;
  expires_at: string;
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
