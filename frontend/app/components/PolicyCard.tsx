"use client";

import { useState, useRef, useEffect } from "react";
import { FileText, Clock, MoreVertical, Trash2, Edit2 } from "lucide-react";

interface PolicyCardProps {
  id?: string;
  title: string;
  company?: string;
  pages?: number;
  status?: "compliant" | "review" | "risk" | "draft";
  category?: string;
  lastModified?: string;
  size?: string;
  onClick?: () => void;
  onDelete?: (id: string) => Promise<void>;
  onModify?: (id: string) => void;
  categories?: string[];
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
  id,
  title,
  company,
  pages,
  status,
  category,
  lastModified,
  size,
  onClick,
  onDelete,
  onModify,
  categories,
}: PolicyCardProps) {
  const statusInfo = status ? statusConfig[status] : null;
  const [showMenu, setShowMenu] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    }

    if (showMenu) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [showMenu]);

  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    if (!id || !onDelete) return;
    try {
      setIsDeleting(true);
      await onDelete(id);
      setShowDeleteConfirm(false);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleModifyClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
    if (id && onModify) {
      onModify(id);
    }
  };

  return (
    <>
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
                <p className="text-xs text-on-surface-variant mt-0.5">
                  {company}
                </p>
              )}
            </div>
          </div>

          {/* More Options Button with Dropdown Menu */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={handleMenuClick}
              className="p-1 rounded-md text-outline hover:bg-surface-container-high hover:text-on-surface transition-colors opacity-0 group-hover:opacity-100"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {/* Dropdown Menu */}
            {showMenu && (
              <div className="absolute right-0 mt-2 w-36 bg-surface-container-lowest rounded-lg shadow-ambient border border-outline-variant/15 py-1 z-10">
                <button
                  onClick={handleModifyClick}
                  disabled={!onModify}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs text-on-surface hover:bg-surface-container-high transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  Modify
                </button>
                <button
                  onClick={handleDeleteClick}
                  disabled={!onDelete}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs text-error hover:bg-error-container/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Metadata Row */}
        <div className="mt-3.5 flex items-center gap-3 flex-wrap">
          {statusInfo && (
            <span
              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[0.65rem] font-medium ${statusInfo.bgColor} ${statusInfo.textColor}`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${statusInfo.dotColor}`}
              />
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
          {size && <span className="text-[0.65rem] text-outline">{size}</span>}
        </div>

        {/* Last modified */}
        {lastModified && (
          <div className="mt-3 flex items-center gap-1.5 text-[0.625rem] text-outline">
            <Clock className="w-3 h-3" />
            {lastModified}
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-surface-container-lowest rounded-xl shadow-ambient-lg p-6 max-w-sm w-full mx-4 border border-outline-variant/15">
            <h3 className="text-sm font-semibold text-on-surface mb-2">
              Delete Policy?
            </h3>
            <p className="text-xs text-on-surface-variant mb-6">
              Are you sure you want to delete "<strong>{title}</strong>"? This
              action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                disabled={isDeleting}
                className="px-4 py-2 rounded-lg text-xs font-medium text-on-surface bg-surface-container-high hover:bg-surface-container-high/80 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="px-4 py-2 rounded-lg text-xs font-medium text-on-error bg-error-container hover:bg-error-container/80 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
