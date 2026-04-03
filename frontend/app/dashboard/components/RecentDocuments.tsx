"use client";

import { useEffect, useState } from "react";
import { getDocuments } from "@/lib/apiClient";
import type { DocumentSummary } from "@/lib/types";
import { FileText, ArrowRight, Calendar, HardDrive } from "lucide-react";
import { useRouter } from "next/navigation";

function formatTimeAgo(dateStr?: string): string {
  if (!dateStr) return "Unknown";
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

const categoryColors: Record<string, string> = {
  Privacy: "bg-primary-fixed/50 text-on-primary-fixed-variant",
  Security: "bg-error-container text-on-error-container",
  HR: "bg-secondary-container/60 text-on-secondary-container",
  Legal: "bg-tertiary-fixed/50 text-on-tertiary-fixed-variant",
  Compliance: "bg-surface-container-high text-on-surface",
};

export default function RecentDocuments() {
  const [documents, setDocuments] = useState<DocumentSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    getDocuments()
      .then((r) => {
        // Show most recent 5 documents
        setDocuments(r.documents.slice(0, 5));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/20 h-full flex flex-col">
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-lg font-headline font-bold text-on-surface">
          Recent Documents
        </h3>
        <button
          onClick={() => router.push("/policy-library")}
          className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
        >
          View All
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {loading ? (
        <div className="flex-1 space-y-3">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-16 rounded-lg bg-surface-container animate-pulse"
            />
          ))}
        </div>
      ) : documents.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
          <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center mb-4">
            <FileText className="w-7 h-7 text-outline-variant" />
          </div>
          <p className="text-sm font-semibold text-on-surface mb-1">
            No documents yet
          </p>
          <p className="text-xs text-on-surface-variant max-w-xs">
            Upload your first document to get started with AI-powered compliance
            analysis
          </p>
        </div>
      ) : (
        <div className="flex-1">
          <div className="overflow-hidden rounded-xl border border-outline-variant/15">
            <table className="w-full">
              <thead>
                <tr className="bg-surface-container-low">
                  <th className="text-left px-4 py-3 text-xs font-bold text-on-surface-variant tracking-wider">
                    DOCUMENT
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-on-surface-variant tracking-wider hidden sm:table-cell">
                    CATEGORY
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-on-surface-variant tracking-wider hidden md:table-cell">
                    SIZE
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-bold text-on-surface-variant tracking-wider">
                    MODIFIED
                  </th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc, i) => (
                  <tr
                    key={doc.id}
                    onClick={() => router.push(`/document-viewer?id=${doc.id}`)}
                    className={`hover:bg-surface-container-low/50 cursor-pointer transition-colors ${
                      i !== documents.length - 1
                        ? "border-b border-outline-variant/10"
                        : ""
                    }`}
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary-fixed/30 flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4 text-primary" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-on-surface truncate max-w-[200px]">
                            {doc.title}
                          </p>
                          <p className="text-xs text-on-surface-variant">
                            {doc.company} · {doc.pages}{" "}
                            {doc.pages === 1 ? "page" : "pages"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 hidden sm:table-cell">
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-md ${
                          categoryColors[doc.category] ||
                          "bg-surface-container-high text-on-surface"
                        }`}
                      >
                        {doc.category}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      <span className="text-xs text-on-surface-variant flex items-center gap-1">
                        <HardDrive className="w-3 h-3" />
                        {doc.size || "—"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span className="text-xs text-on-surface-variant flex items-center gap-1 justify-end">
                        <Calendar className="w-3 h-3" />
                        {formatTimeAgo(doc.last_modified)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
