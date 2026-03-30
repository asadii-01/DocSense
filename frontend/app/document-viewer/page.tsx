"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  FileText,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  ZoomIn,
  ZoomOut,
  Download,
} from "lucide-react";
import type { DocumentDetailResponse } from "@/lib/types";
import * as api from "@/lib/apiClient";

function formatDate(value?: string): string {
  if (!value) return "Unknown";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Unknown" : date.toLocaleDateString();
}

export default function DocumentViewerPage() {
  const searchParams = useSearchParams();
  const documentId = searchParams.get("id");
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [documentData, setDocumentData] = useState<DocumentDetailResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadDocument = async () => {
      try {
        setIsLoading(true);

        let resolvedId = documentId;
        if (!resolvedId) {
          const list = await api.getDocuments();
          resolvedId = list.documents[0]?.id;
        }

        if (!resolvedId) {
          throw new Error("No documents available");
        }

        const detail = await api.getDocumentById(resolvedId);
        setDocumentData(detail);
        setCurrentPage(1);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load document");
      } finally {
        setIsLoading(false);
      }
    };

    loadDocument();
  }, [documentId]);

  const totalPages = documentData?.pages ?? 1;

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
                {documentData?.source_file || "Loading document..."}
              </h2>
              <p className="text-[0.65rem] text-on-surface-variant">
                {totalPages} Pages • {documentData?.size || "Unknown"} • {documentData?.company || "Unknown"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-surface-container-low rounded-lg px-2 py-1">
              <button
                onClick={() => setZoom(Math.max(50, zoom - 10))}
                className="p-1 text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs text-on-surface-variant font-medium min-w-[3rem] text-center">
                {zoom}%
              </span>
              <button
                onClick={() => setZoom(Math.min(200, zoom + 10))}
                className="p-1 text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            <button className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Document Content */}
        <div className="flex-1 overflow-y-auto bg-surface-container-low p-6 lg:p-8">
          <div
            className="max-w-3xl mx-auto bg-surface-container-lowest rounded-xl shadow-ambient p-8 lg:p-10"
            style={{ fontSize: `${zoom}%` }}
          >
            {isLoading && <p className="text-sm text-on-surface-variant">Loading document...</p>}
            {error && <p className="text-sm text-error">Could not load document: {error}</p>}
            {!isLoading && !error && documentData && (
              <>
                <h1 className="font-heading text-2xl font-bold text-primary mb-2">
                  {documentData.title}
                </h1>
                <p className="text-xs text-on-surface-variant mb-8 border-b border-outline-variant/15 pb-4">
                  Last updated: {formatDate(documentData.last_modified)}
                </p>

                {documentData.sections.map((section) => (
                  <div key={section.id} className="mb-8" id={`section-${section.id}`}>
                    <h2 className="font-heading text-lg font-bold text-on-surface mb-3">
                      {section.title}
                    </h2>
                    <div className="text-sm text-on-surface-variant leading-relaxed whitespace-pre-line">
                      {section.content}
                    </div>
                    <p className="text-[0.6rem] text-outline mt-2">Page {section.page}</p>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Page Navigation */}
        <div className="flex items-center justify-center gap-3 px-6 py-3 border-t border-outline-variant/15 bg-surface-container-lowest">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors disabled:opacity-30"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs text-on-surface-variant font-medium">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() =>
              setCurrentPage(Math.min(totalPages, currentPage + 1))
            }
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors disabled:opacity-30"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <aside className="w-80 border-l border-outline-variant/15 bg-surface-container-lowest overflow-y-auto shrink-0 hidden xl:block">
        {/* Document Sections */}
        <div className="p-5 space-y-6">
          <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.05em] text-on-surface-variant mb-3">
            Document Sections
          </h3>
          <div className="space-y-1">
            {(documentData?.sections || []).map((section) => (
              <button
                key={section.id}
                onClick={() => {
                  const target = document.getElementById(`section-${section.id}`);
                  target?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-xs hover:bg-surface-container-high transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5 text-on-surface-variant shrink-0" />
                <span className="text-on-surface-variant truncate">
                  {section.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
