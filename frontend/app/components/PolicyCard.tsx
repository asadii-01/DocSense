"use client";

import { FileText, Clock, MoreVertical } from "lucide-react";

interface PolicyCardProps {
  title: string;
  company?: string;
  pages?: number;
  status?: "compliant" | "review" | "risk" | "draft";
  category?: string;
  lastModified?: string;
  size?: string;
  onClick?: () => void;
}

const statusConfig = {
  compliant: {
    label: "Compliant",
    dotColor: "bg-success",
    bgColor: "bg-success-container",
    textColor: "text-success",
  },
  review: {
    label: "In Review",
    dotColor: "bg-amber-500",
    bgColor: "bg-amber-50",
    textColor: "text-amber-700",
  },
  risk: {
    label: "At Risk",
    dotColor: "bg-error",
    bgColor: "bg-error-container",
    textColor: "text-on-error-container",
  },
  draft: {
    label: "Draft",
    dotColor: "bg-outline",
    bgColor: "bg-surface-container-highest",
    textColor: "text-on-surface-variant",
  },
};

export default function PolicyCard({
  title,
  company,
  pages,
  status,
  category,
  lastModified,
  size,
  onClick,
}: PolicyCardProps) {
  const statusInfo = status ? statusConfig[status] : null;

  return (
    <div
      onClick={onClick}
      className="group bg-surface-container-lowest rounded-xl p-5 hover:shadow-ambient transition-all duration-300 cursor-pointer border border-outline-variant/10 hover:border-outline-variant/25"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-primary-fixed/30 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-semibold text-on-surface truncate group-hover:text-primary transition-colors">
              {title}
            </h4>
            {company && (
              <p className="text-xs text-on-surface-variant mt-0.5">{company}</p>
            )}
          </div>
        </div>

        <button className="p-1 rounded-md text-outline hover:bg-surface-container-high hover:text-on-surface transition-colors opacity-0 group-hover:opacity-100">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      {/* Metadata Row */}
      <div className="mt-3.5 flex items-center gap-3 flex-wrap">
        {statusInfo && (
          <span
            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[0.65rem] font-medium ${statusInfo.bgColor} ${statusInfo.textColor}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dotColor}`} />
            {statusInfo.label}
          </span>
        )}
        {category && (
          <span className="text-[0.65rem] font-medium text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded">
            {category}
          </span>
        )}
        {pages && (
          <span className="text-[0.65rem] text-outline">{pages} pages</span>
        )}
        {size && (
          <span className="text-[0.65rem] text-outline">{size}</span>
        )}
      </div>

      {/* Last modified */}
      {lastModified && (
        <div className="mt-3 flex items-center gap-1.5 text-[0.625rem] text-outline">
          <Clock className="w-3 h-3" />
          {lastModified}
        </div>
      )}
    </div>
  );
}
