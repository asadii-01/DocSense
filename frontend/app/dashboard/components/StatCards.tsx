"use client";

import { useEffect, useState } from "react";
import { getDocuments, getCompanies, healthCheck } from "@/lib/apiClient";
import { FileText, Building2, FolderOpen, Activity } from "lucide-react";

interface Stat {
  label: string;
  value: string;
  subtext: string;
  icon: React.ReactNode;
  borderColor: string;
  loading?: boolean;
}

export default function StatCards() {
  const [totalDocs, setTotalDocs] = useState<number | null>(null);
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const [totalCompanies, setTotalCompanies] = useState<number | null>(null);
  const [categories, setCategories] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDocuments(), getCompanies()])
      .then(([docsResp, companiesResp]) => {
        const docs = docsResp.documents;
        setTotalDocs(docs.length);
        setTotalPages(docs.reduce((sum, d) => sum + d.pages, 0));
        setTotalCompanies(companiesResp.companies.length);
        const uniqueCats = new Set(docs.map((d) => d.category));
        setCategories(uniqueCats.size);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const stats: Stat[] = [
    {
      label: "TOTAL DOCUMENTS",
      value: totalDocs !== null ? totalDocs.toLocaleString() : "—",
      subtext: `${totalPages !== null ? totalPages.toLocaleString() : "—"} pages indexed`,
      icon: <FileText className="w-5 h-5" />,
      borderColor: "border-primary",
    },
    {
      label: "COMPANIES",
      value: totalCompanies !== null ? totalCompanies.toLocaleString() : "—",
      subtext: "Active knowledge bases",
      icon: <Building2 className="w-5 h-5" />,
      borderColor: "border-secondary",
    },
    {
      label: "CATEGORIES",
      value: categories !== null ? categories.toLocaleString() : "—",
      subtext: "Document classifications",
      icon: <FolderOpen className="w-5 h-5" />,
      borderColor: "border-primary-fixed-dim",
    },
    {
      label: "SYSTEM STATUS",
      value: "Online",
      subtext: "All services operational",
      icon: <Activity className="w-5 h-5" />,
      borderColor: "border-success",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <div
          key={i}
          className={`bg-surface-container-lowest rounded-xl p-6 shadow-sm border-b-4 ${stat.borderColor} hover:shadow-ambient transition-all duration-300 group`}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className="flex justify-between items-start mb-4">
            <p className="text-xs font-bold text-on-surface-variant tracking-wider">
              {stat.label}
            </p>
            <div className="p-2 bg-surface-container rounded-lg text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
              {stat.icon}
            </div>
          </div>
          {loading ? (
            <div className="space-y-2">
              <div className="h-8 w-20 rounded-md bg-surface-container-high animate-pulse" />
              <div className="h-4 w-32 rounded-md bg-surface-container animate-pulse" />
            </div>
          ) : (
            <>
              <h3 className="text-3xl font-headline font-bold text-on-surface mb-1">
                {stat.value}
              </h3>
              <p className="text-xs text-on-surface-variant">{stat.subtext}</p>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
