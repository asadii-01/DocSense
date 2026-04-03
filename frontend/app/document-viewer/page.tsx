"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FileText, Download } from "lucide-react";
import type { DocumentDetailResponse, DocumentSummary } from "@/lib/types";
import * as api from "@/lib/apiClient";

function formatDate(value?: string): string {
  if (!value) return "Unknown";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Unknown" : date.toLocaleDateString();
}

export default function DocumentViewerPage() {
  const searchParams = useSearchParams();
  const documentId = searchParams.get("id");
  const [documents, setDocuments] = useState<DocumentSummary[]>([]);
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(
    null,
  );
  const [documentData, setDocumentData] =
    useState<DocumentDetailResponse | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [iframeRetryUsed, setIframeRetryUsed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshPdfUrl = async (targetDocumentId: string) => {
    const link = await api.getDocumentPdfLink(targetDocumentId);
    setPdfUrl(link.pdf_url);
  };

  useEffect(() => {
    const initializeDocuments = async () => {
      try {
        setIsLoading(true);
        const list = await api.getDocuments();
        setDocuments(list.documents);

        if (list.documents.length === 0) {
          setSelectedDocumentId(null);
          setDocumentData(null);
          setPdfUrl(null);
          setError("No documents available");
          return;
        }

        if (documentId && list.documents.some((doc) => doc.id === documentId)) {
          setSelectedDocumentId(documentId);
        } else {
          setSelectedDocumentId(null);
          setDocumentData(null);
          setPdfUrl(null);
        }
        setError(null);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load document",
        );
      } finally {
        setIsLoading(false);
      }
    };

    void initializeDocuments();
  }, [documentId]);

  useEffect(() => {
    const loadSelectedDocument = async () => {
      if (!selectedDocumentId) {
        return;
      }

      try {
        setIsLoading(true);
        const detail = await api.getDocumentById(selectedDocumentId);
        setDocumentData(detail);
        setIframeRetryUsed(false);

        if (detail.pdf_url) {
          setPdfUrl(detail.pdf_url);
        } else {
          await refreshPdfUrl(selectedDocumentId);
        }

        setError(null);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load document",
        );
      } finally {
        setIsLoading(false);
      }
    };

    void loadSelectedDocument();
  }, [selectedDocumentId]);

  const handleIframeError = () => {
    if (!documentData?.id) {
      return;
    }

    if (!iframeRetryUsed) {
      setIframeRetryUsed(true);
      void refreshPdfUrl(documentData.id);
      return;
    }

    setError("Could not load PDF preview. Please reload the page.");
  };

  return (
    <div className="flex h-screen">
      {/* Document Viewer */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-outline-variant/15 bg-surface-container-lowest">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <FileText className="w-4 h-4 text-on-primary" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-on-surface">
                {documentData?.source_file || "No document selected"}
              </h2>
              <p className="text-[0.65rem] text-on-surface-variant">
                {documentData?.pages ?? 1} Pages •{" "}
                {documentData?.size || "Unknown"} •{" "}
                {documentData?.company || "Unknown"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedDocumentId ?? ""}
              onChange={(event) => {
                const nextId = event.target.value || null;
                setSelectedDocumentId(nextId);
                setError(null);
              }}
              className="min-w-60 px-3 py-2 text-xs rounded-lg bg-surface-container-low border border-outline-variant/25 text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="">Select a document</option>
              {documents.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.title} ({doc.company})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                if (pdfUrl) {
                  window.open(pdfUrl, "_blank", "noopener,noreferrer");
                }
              }}
              className="inline-flex items-center gap-2 text-xs px-3 py-2 rounded-lg border border-outline-variant/20 text-on-surface-variant hover:bg-surface-container-high transition-colors"
              disabled={!pdfUrl}
            >
              <Download className="w-3.5 h-3.5" />
              Open PDF
            </button>
          </div>
        </div>

        {/* Document Content */}
        <div className="flex-1 overflow-y-auto bg-surface-container-low p-6 lg:p-8">
          <div className="max-w-5xl mx-auto bg-surface-container-lowest rounded-xl shadow-ambient p-4 lg:p-6 min-h-[70vh]">
            {isLoading && (
              <p className="text-sm text-on-surface-variant">
                Loading document...
              </p>
            )}
            {error && (
              <p className="text-sm text-error">
                Could not load document: {error}
              </p>
            )}
            {!isLoading && !error && !selectedDocumentId && (
              <p className="text-sm text-on-surface-variant">
                Select a document to begin preview.
              </p>
            )}
            {!isLoading && !error && documentData && pdfUrl && (
              <>
                <h1 className="font-heading text-2xl font-bold text-primary mb-2">
                  {documentData.title}
                </h1>
                <p className="text-xs text-on-surface-variant mb-8 border-b border-outline-variant/15 pb-4">
                  Last updated: {formatDate(documentData.last_modified)}
                </p>

                <iframe
                  src={pdfUrl}
                  title={documentData.title}
                  className="w-full h-[75vh] rounded-lg border border-outline-variant/20"
                  onError={handleIframeError}
                />
              </>
            )}
          </div>
        </div>
      </div>

      <aside className="w-80 border-l border-outline-variant/15 bg-surface-container-lowest overflow-y-auto shrink-0 hidden xl:block">
        {/* Document Metadata */}
        <div className="p-5 space-y-6">
          <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.05em] text-on-surface-variant mb-3">
            Document Info
          </h3>
          <div className="space-y-2 text-xs text-on-surface-variant">
            <p>
              <span className="text-on-surface font-medium">Company:</span>{" "}
              {documentData?.company || "Unknown"}
            </p>
            <p>
              <span className="text-on-surface font-medium">Pages:</span>{" "}
              {documentData?.pages ?? 1}
            </p>
            <p>
              <span className="text-on-surface font-medium">Size:</span>{" "}
              {documentData?.size || "Unknown"}
            </p>
            <p>
              <span className="text-on-surface font-medium">Source:</span>{" "}
              {documentData?.source_file || "Unknown"}
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
