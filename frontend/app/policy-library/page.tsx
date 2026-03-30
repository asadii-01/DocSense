"use client";

import { useState } from "react";
import { Search, Upload, Filter, Grid3X3, List } from "lucide-react";
import PolicyCard from "../components/PolicyCard";

const categories = ["All", "Privacy", "Security", "HR", "Compliance", "Legal"];

const documents = [
  {
    title: "Global Information Security Policy",
    company: "Microsoft",
    pages: 142,
    status: "compliant" as const,
    category: "Security",
    lastModified: "Updated 2 days ago",
    size: "3.2 MB",
  },
  {
    title: "Data Retention & Privacy Framework",
    company: "Google",
    pages: 89,
    status: "review" as const,
    category: "Privacy",
    lastModified: "Updated 1 week ago",
    size: "2.1 MB",
  },
  {
    title: "Employee Remote Work Agreement",
    company: "Meta",
    pages: 34,
    status: "compliant" as const,
    category: "HR",
    lastModified: "Updated 3 days ago",
    size: "890 KB",
  },
  {
    title: "Ethical Conduct & Anti-Bribery Policy",
    company: "Apple",
    pages: 67,
    status: "risk" as const,
    category: "Compliance",
    lastModified: "Updated 2 weeks ago",
    size: "1.8 MB",
  },
  {
    title: "Terms of Use v3.2",
    company: "OpenAI",
    pages: 48,
    status: "compliant" as const,
    category: "Legal",
    lastModified: "Updated yesterday",
    size: "1.2 MB",
  },
  {
    title: "Usage Policy & Restrictions",
    company: "OpenAI",
    pages: 32,
    status: "compliant" as const,
    category: "Compliance",
    lastModified: "Updated 4 days ago",
    size: "780 KB",
  },
  {
    title: "Community Standards 2024",
    company: "Meta",
    pages: 156,
    status: "review" as const,
    category: "Legal",
    lastModified: "Updated 5 days ago",
    size: "4.1 MB",
  },
  {
    title: "App Store Review Guidelines",
    company: "Apple",
    pages: 98,
    status: "compliant" as const,
    category: "Compliance",
    lastModified: "Updated 1 week ago",
    size: "2.8 MB",
  },
];

export default function PolicyLibraryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredDocs = documents.filter((doc) => {
    const matchesCategory =
      activeCategory === "All" || doc.category === activeCategory;
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.company.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg gradient-primary text-on-primary text-sm font-medium shadow-ambient hover:shadow-ambient-lg transition-all duration-200">
          <Upload className="w-4 h-4" />
          Upload PDF
        </button>
      </div>

      {/* Results Count */}
      <p className="text-[0.6875rem] font-medium uppercase tracking-[0.04em] text-on-surface-variant mb-4">
        {filteredDocs.length} document{filteredDocs.length !== 1 ? "s" : ""} found
      </p>

      {/* Document Grid */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
            : "space-y-3"
        }
      >
        {filteredDocs.map((doc, i) => (
          <PolicyCard
            key={i}
            title={doc.title}
            company={doc.company}
            pages={doc.pages}
            status={doc.status}
            category={doc.category}
            lastModified={doc.lastModified}
            size={doc.size}
          />
        ))}
      </div>

      {filteredDocs.length === 0 && (
        <div className="text-center py-16">
          <p className="text-on-surface-variant text-sm">
            No documents match your search criteria.
          </p>
        </div>
      )}
    </div>
  );
}
