"use client";

import { useRef, useState } from "react";
import {
  X,
  Upload as UploadIcon,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import * as api from "@/lib/apiClient";
import { useUploadModal } from "@/app/contexts/UploadModalContext";

type MessageType = "success" | "error" | null;

export default function UploadModal() {
  const {
    isOpen,
    closeModal,
    companyName: defaultCompanyName,
  } = useUploadModal();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [companyName, setCompanyName] = useState(defaultCompanyName || "");
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState<{ type: MessageType; text: string }>({
    type: null,
    text: "",
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf") {
        setSelectedFile(file);
        setMessage({ type: null, text: "" });
      } else {
        setSelectedFile(null);
        setMessage({
          type: "error",
          text: "Please select a PDF file",
        });
      }
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedFile) {
      setMessage({
        type: "error",
        text: "Please select a file",
      });
      return;
    }

    try {
      setIsUploading(true);
      setMessage({ type: null, text: "" });

      const response = await api.ingestDocument(
        selectedFile,
        companyName || undefined,
      );

      if (response.success) {
        setMessage({
          type: "success",
          text: `✅ Successfully uploaded and indexed "${selectedFile.name}" as "${response.company}". You can now ask questions about this document.`,
        });
        setSelectedFile(null);
        setCompanyName("");
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }

        // Auto-close after 3 seconds
        setTimeout(() => {
          closeModal();
        }, 3000);
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: `⚠️ Could not upload "${selectedFile.name}". ${error instanceof Error ? error.message : "Make sure the backend server is running."}`,
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleClose = () => {
    if (!isUploading) {
      setSelectedFile(null);
      setCompanyName("");
      setMessage({ type: null, text: "" });
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      closeModal();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-8 relative">
        {/* Close Button */}
        <button
          onClick={handleClose}
          disabled={isUploading}
          className="absolute top-4 right-4 p-1 text-slate-500 hover:text-slate-700 disabled:opacity-50"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#ecfdf5] flex items-center justify-center shrink-0">
            <UploadIcon className="w-5 h-5 text-[#006c49]" />
          </div>
          <h2 className="text-lg font-bold text-[#003527]">Upload Document</h2>
        </div>

        {/* Form */}
        <form onSubmit={handleUpload} className="flex flex-col gap-6">
          {/* File Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">
              PDF File
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              disabled={isUploading}
              className="block w-full text-sm text-slate-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-lg file:border-0
                file:text-sm file:font-semibold
                file:bg-[#ecfdf5] file:text-[#006c49]
                hover:file:bg-[#d1f2eb]
                disabled:opacity-50 disabled:cursor-not-allowed"
            />
            {selectedFile && (
              <p className="text-xs text-[#006c49] mt-2 font-medium">
                Selected: {selectedFile.name}
              </p>
            )}
          </div>

          {/* Company Name Field (Optional) */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">
              Company Name <span className="text-slate-400">(optional)</span>
            </label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              disabled={isUploading}
              placeholder="e.g., Acme Corp"
              className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-medium text-slate-900 placeholder-slate-400 focus:border-[#006c49] focus:ring-[#006c49] outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          {/* Message Display */}
          {message.text && (
            <div
              className={`flex gap-3 p-4 rounded-lg text-sm ${
                message.type === "success"
                  ? "bg-[#ecfdf5] text-[#003527]"
                  : "bg-[#fef2f2] text-[#7f1d1d]"
              }`}
            >
              {message.type === "success" ? (
                <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              )}
              <p className="leading-relaxed">{message.text}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!selectedFile || isUploading}
            className="w-full py-2.5 px-4 rounded-lg bg-[#006c49] text-white font-semibold text-sm hover:bg-[#003527] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isUploading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <UploadIcon className="w-4 h-4" />
                Upload Document
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
