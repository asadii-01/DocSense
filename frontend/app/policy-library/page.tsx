"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Upload, Filter, Grid3X3, List } from "lucide-react";
import PolicyCard from "../components/PolicyCard";
import ModifyPolicyModal from "../components/ModifyPolicyModal";
import * as api from "@/lib/apiClient";
import { useUploadModal } from "@/app/contexts/UploadModalContext";
import type { DocumentSummary } from "@/lib/types";

const STATIC_CATEGORIES = [
  "All",
  "Privacy",
  "Security",
  "HR",
  "Compliance",
  "Legal",
];

function formatLastModified(value?: string): string {
  if (!value) return "Unknown";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown";
  return date.toLocaleDateString();
}

export default function PolicyLibraryPage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [documents, setDocuments] = useState<DocumentSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [operationMessage, setOperationMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [isOperating, setIsOperating] = useState(false);
  const { openModal } = useUploadModal();

  const CATEGORY_OPTIONS = ["Privacy", "Security", "HR", "Compliance", "Legal"];

  useEffect(() => {
    const loadDocuments = async () => {
      try {
        setIsLoading(true);
        const response = await api.getDocuments();
        setDocuments(response.documents);
        setError(null);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load documents",
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadDocuments();
  }, []);

  const categories = useMemo(() => {
    const dynamic = new Set(documents.map((doc) => doc.category));
    return ["All", ...STATIC_CATEGORIES.filter((c) => dynamic.has(c))];
  }, [documents]);

  const filteredDocs = documents.filter((doc) => {
    const matchesCategory =
      activeCategory === "All" || doc.category === activeCategory;
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.company.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDeletePolicy = async (docId: string) => {
    try {
      setIsOperating(true);
      await api.deleteDocument(docId);
      setDocuments((prev) => prev.filter((d) => d.id !== docId));
      setOperationMessage({
        type: "success",
        text: "Policy deleted successfully.",
      });
      setTimeout(() => setOperationMessage(null), 3000);
    } catch (err) {
      const errorMsg =
        err instanceof Error ? err.message : "Failed to delete policy";
      setOperationMessage({
        type: "error",
        text: errorMsg,
      });
      setTimeout(() => setOperationMessage(null), 5000);
    } finally {
      setIsOperating(false);
    }
  };

  const handleModifyPolicy = (docId: string) => {
    setEditingDocId(docId);
  };

  const handleSaveModifyPolicy = async (company: string, category: string) => {
    if (!editingDocId) return;

    try {
      setIsOperating(true);
      await api.updateDocument(editingDocId, company, category);

      // Update local document list
      setDocuments((prev) =>
        prev.map((d) =>
          d.id === editingDocId ? { ...d, company, category } : d,
        ),
      );

      setEditingDocId(null);
      setOperationMessage({
        type: "success",
        text: "Policy updated successfully.",
      });
      setTimeout(() => setOperationMessage(null), 3000);
    } catch (err) {
      const errorMsg =
        err instanceof Error ? err.message : "Failed to update policy";
      setOperationMessage({
        type: "error",
        text: errorMsg,
      });
      setTimeout(() => setOperationMessage(null), 5000);
    } finally {
      setIsOperating(false);
    }
  };

  const editingDoc = documents.find((d) => d.id === editingDocId);

  return (
    <div className="min-h-screen px-8 lg:px-12 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-heading text-2xl font-bold text-on-surface">
          Policy Library
        </h1>
        <p className="text-sm text-on-surface-variant mt-1">
          Browse, search, and manage your compliance document repository.
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-4 mb-6 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface-container-lowest text-sm text-on-surface placeholder:text-outline border border-outline-variant/15 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-1.5">
          <Filter className="w-4 h-4 text-outline mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:bg-surface-container-high"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 bg-surface-container-low rounded-lg p-1 ml-auto">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-1.5 rounded-md transition-colors ${
              viewMode === "grid"
                ? "bg-surface-container-lowest text-on-surface shadow-sm"
                : "text-outline"
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-1.5 rounded-md transition-colors ${
              viewMode === "list"
                ? "bg-surface-container-lowest text-on-surface shadow-sm"
                : "text-outline"
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>

        {/* Upload */}
        <button
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg gradient-primary text-on-primary text-sm font-medium shadow-ambient hover:shadow-ambient-lg transition-all duration-200"
          onClick={() => openModal()}
        >
          <Upload className="w-4 h-4" />
          Upload PDF
        </button>
      </div>

      {/* Results Count */}
      <p className="text-[0.6875rem] font-medium uppercase tracking-[0.04em] text-on-surface-variant mb-4">
        {isLoading
          ? "Loading documents..."
          : `${filteredDocs.length} document${filteredDocs.length !== 1 ? "s" : ""} found`}
      </p>

      {error && (
        <p className="text-sm text-error mb-4">
          Could not load documents: {error}
        </p>
      )}

      {/* Operation Message (Success/Error) */}
      {operationMessage && (
        <div
          className={`mb-4 p-3 rounded-lg text-sm font-medium ${
            operationMessage.type === "success"
              ? "bg-success-container text-on-success-container"
              : "bg-error-container text-on-error-container"
          }`}
        >
          {operationMessage.text}
        </div>
      )}

      {/* Document Grid */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
            : "space-y-3"
        }
      >
        {filteredDocs.map((doc) => (
          <PolicyCard
            key={doc.id}
            id={doc.id}
            title={doc.title}
            company={doc.company}
            pages={doc.pages}
            status={doc.status}
            category={doc.category}
            lastModified={formatLastModified(doc.last_modified)}
            size={doc.size}
            onClick={() =>
              router.push(`/document-viewer?id=${encodeURIComponent(doc.id)}`)
            }
            onDelete={handleDeletePolicy}
            onModify={handleModifyPolicy}
            categories={CATEGORY_OPTIONS}
          />
        ))}
      </div>

      {!isLoading && filteredDocs.length === 0 && (
        <div className="text-center py-16">
          <p className="text-on-surface-variant text-sm">
            No documents match your search criteria.
          </p>
        </div>
      )}

      {/* Modify Policy Modal */}
      {editingDoc && (
        <ModifyPolicyModal
          isOpen={!!editingDoc}
          title={editingDoc.title}
          currentCompany={editingDoc.company}
          currentCategory={editingDoc.category}
          categories={CATEGORY_OPTIONS}
          onClose={() => setEditingDocId(null)}
          onSave={handleSaveModifyPolicy}
        />
      )}
    </div>
  );
}
