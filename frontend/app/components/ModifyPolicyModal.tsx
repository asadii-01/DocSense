"use client";

import { useState } from "react";
import { X, AlertCircle, CheckCircle } from "lucide-react";

interface ModifyPolicyModalProps {
  isOpen: boolean;
  title: string;
  currentCompany: string;
  currentCategory: string;
  categories: string[];
  onClose: () => void;
  onSave: (company: string, category: string) => Promise<void>;
}

type MessageType = "success" | "error" | null;

export default function ModifyPolicyModal({
  isOpen,
  title,
  currentCompany,
  currentCategory,
  categories,
  onClose,
  onSave,
}: ModifyPolicyModalProps) {
  const [company, setCompany] = useState(currentCompany);
  const [category, setCategory] = useState(currentCategory);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: MessageType; text: string }>({
    type: null,
    text: "",
  });

  const handleClose = () => {
    if (!isSaving) {
      setCompany(currentCompany);
      setCategory(currentCategory);
      setMessage({ type: null, text: "" });
      onClose();
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!company.trim()) {
      setMessage({
        type: "error",
        text: "Company name cannot be empty",
      });
      return;
    }

    if (!category) {
      setMessage({
        type: "error",
        text: "Please select a category",
      });
      return;
    }

    try {
      setIsSaving(true);
      setMessage({ type: null, text: "" });

      await onSave(company, category);

      setMessage({
        type: "success",
        text: `✅ Successfully updated "${title}".`,
      });

      // Auto-close after 2 seconds
      setTimeout(() => {
        handleClose();
      }, 2000);
    } catch (error) {
      setMessage({
        type: "error",
        text: `⚠️ Could not update policy. ${error instanceof Error ? error.message : "Please try again."}`,
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-surface-container-lowest rounded-xl shadow-ambient-lg p-6 max-w-md w-full mx-4 border border-outline-variant/15">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading text-lg font-bold text-on-surface">
            Modify Policy
          </h2>
          <button
            onClick={handleClose}
            disabled={isSaving}
            className="p-1 rounded-md text-outline hover:bg-surface-container-high hover:text-on-surface transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave}>
          {/* Company Name Field */}
          <div className="mb-4">
            <label className="block text-xs font-semibold text-on-surface-variant mb-2 uppercase tracking-[0.04em]">
              Company Name
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              disabled={isSaving}
              placeholder="e.g., Acme Corp"
              className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low text-sm text-on-surface placeholder:text-outline border border-outline-variant/25 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-50"
            />
          </div>

          {/* Category Field */}
          <div className="mb-6">
            <label className="block text-xs font-semibold text-on-surface-variant mb-2 uppercase tracking-[0.04em]">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              disabled={isSaving}
              className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low text-sm text-on-surface border border-outline-variant/25 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-50"
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Message Display */}
          {message.text && (
            <div
              className={`mb-4 flex items-start gap-2 p-3 rounded-lg text-xs ${
                message.type === "success"
                  ? "bg-success-container text-on-success-container"
                  : "bg-error-container text-on-error-container"
              }`}
            >
              {message.type === "success" ? (
                <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <p>{message.text}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSaving}
              className="px-4 py-2 rounded-lg text-xs font-medium text-on-surface bg-surface-container-high hover:bg-surface-container-high/80 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving || !company.trim() || !category}
              className="px-4 py-2 rounded-lg text-xs font-medium gradient-primary text-on-primary shadow-ambient hover:shadow-ambient-lg transition-all disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
