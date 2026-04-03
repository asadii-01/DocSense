"use client";

import { useEffect, useState } from "react";
import { getCompanies } from "@/lib/apiClient";
import { Building2, ArrowRight, Database } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CompanyOverview() {
  const [companies, setCompanies] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    getCompanies()
      .then((r) => setCompanies(r.companies))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Pick a color for each company pill
  const pillColors = [
    "bg-primary-fixed/60 text-on-primary-fixed",
    "bg-secondary-container/60 text-on-secondary-container",
    "bg-tertiary-fixed/60 text-on-tertiary-fixed",
    "bg-surface-container-high text-on-surface",
  ];

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/20 h-full flex flex-col">
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-lg font-headline font-bold text-on-surface">
          Knowledge Bases
        </h3>
        <div className="p-2 rounded-lg bg-surface-container">
          <Database className="w-4 h-4 text-primary" />
        </div>
      </div>

      {loading ? (
        <div className="flex-1 space-y-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-12 rounded-lg bg-surface-container animate-pulse"
            />
          ))}
        </div>
      ) : companies.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
          <Building2 className="w-10 h-10 text-outline-variant mb-3" />
          <p className="text-sm text-on-surface-variant">
            No knowledge bases yet
          </p>
          <p className="text-xs text-outline mt-1">
            Upload documents to create your first knowledge base
          </p>
        </div>
      ) : (
        <div className="flex-1 space-y-2">
          {companies.map((company, i) => (
            <button
              key={company}
              onClick={() => router.push("/policy-library")}
              className="w-full flex items-center gap-3 p-3 rounded-xl bg-surface-container-low hover:bg-surface-container transition-all duration-200 group text-left"
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 ${
                  pillColors[i % pillColors.length]
                }`}
              >
                {company[0]?.toUpperCase() || "?"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-on-surface truncate">
                  {company}
                </p>
                <p className="text-xs text-on-surface-variant">
                  Knowledge base
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-outline-variant group-hover:text-primary transition-colors shrink-0" />
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-outline-variant/15">
        <p className="text-xs text-on-surface-variant">
          <span className="font-semibold text-on-surface">
            {companies.length}
          </span>{" "}
          active knowledge {companies.length === 1 ? "base" : "bases"}
        </p>
      </div>
    </div>
  );
}
