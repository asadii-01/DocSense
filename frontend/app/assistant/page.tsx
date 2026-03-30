"use client";

import { useState, useCallback } from "react";
import { ChevronDown, RotateCcw, Plus } from "lucide-react";
import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";
import SourcePanel from "../components/SourcePanel";
import type { ChatMessage } from "../components/ChatWindow";
import * as api from "@/lib/apiClient";

const demoCompanies = ["OpenAI", "Google", "Apple", "Microsoft", "Meta"];

export default function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<string>("");
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false);
  const [activeDocument, setActiveDocument] = useState<{
    name: string;
    pages: number;
    size: string;
  } | null>(null);
  const [confidenceScore, setConfidenceScore] = useState<number | undefined>();
  const [relatedIntelligence, setRelatedIntelligence] = useState<string[]>([]);

  const handleSelectCompany = async (company: string) => {
    setSelectedCompany(company);
    setShowCompanyDropdown(false);
    try {
      await api.selectCompany(company);
      setActiveDocument({
        name: `${company} Policy Documents`,
        pages: 48,
        size: "2.4 MB",
      });
    } catch {
      // If backend is not running, still set the UI state
      setActiveDocument({
        name: `${company} Policy Documents`,
        pages: 48,
        size: "2.4 MB",
      });
    }
  };

  const handleSend = useCallback(
    async (content: string) => {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsLoading(true);

      try {
        const response = await api.askQuestion(content);
        const assistantMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: response.answer,
          sources: response.sources,
          confidence_score: response.confidence_score,
          confidence_hint: response.confidence_hint,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMsg]);
        setConfidenceScore(response.confidence_score);

        if (response.sources && response.sources.length > 0) {
          setRelatedIntelligence(
            response.sources.slice(0, 3).map((s) => s.snippet)
          );
        }
      } catch {
        // Demo fallback when backend is not available
        const fallbackMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: `Based on the ${selectedCompany || "selected company"}'s policy documents, here is what I found regarding your question:\n\nThe policies indicate that this matter is addressed in Section 4.2 of the relevant document. The key provisions state that users must comply with the applicable terms and any modifications should be reviewed with legal counsel.\n\nPlease note that for a complete analysis, ensure the backend server is running at localhost:8000.`,
          sources: [
            {
              company: selectedCompany || "Company",
              source_file: "policy_document.pdf",
              page: 4,
              snippet:
                "Section 4.2 outlines the applicable provisions regarding this matter...",
            },
          ],
          confidence_score: 85.2,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, fallbackMsg]);
        setConfidenceScore(85.2);
        setRelatedIntelligence([
          "Recent amendments suggest changes to compliance requirements in Q3 2024...",
          "Related provisions in other documents may provide additional context...",
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [selectedCompany]
  );

  const handleFileUpload = async (file: File) => {
    try {
      const response = await api.ingestDocument(file);
      if (response.success && response.company) {
        setSelectedCompany(response.company);
        setActiveDocument({
          name: file.name,
          pages: 0,
          size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        });
        const sysMsg: ChatMessage = {
          id: `system-${Date.now()}`,
          role: "assistant",
          content: `✅ Successfully uploaded and indexed "${file.name}". You can now ask questions about this document.`,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, sysMsg]);
      }
    } catch {
      const errorMsg: ChatMessage = {
        id: `system-${Date.now()}`,
        role: "assistant",
        content: `⚠️ Could not upload "${file.name}". Make sure the backend server is running.`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  const handleReset = async () => {
    setMessages([]);
    setConfidenceScore(undefined);
    setRelatedIntelligence([]);
    try {
      await api.resetSession();
    } catch {
      // Ignore if backend is not available
    }
  };

  return (
    <div className="flex h-screen">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-outline-variant/15 bg-surface-container-lowest">
          <div className="flex items-center gap-3">
            <h2 className="font-heading text-lg font-bold text-on-surface">
              AI Compliance Assistant
            </h2>

            {/* Company Selector */}
            <div className="relative">
              <button
                onClick={() => setShowCompanyDropdown(!showCompanyDropdown)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-low text-sm text-on-surface-variant hover:bg-surface-container-high transition-colors"
              >
                {selectedCompany || "Select Company"}
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {showCompanyDropdown && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-surface-container-lowest rounded-xl shadow-ambient-lg border border-outline-variant/15 py-1 z-50">
                  {demoCompanies.map((company) => (
                    <button
                      key={company}
                      onClick={() => handleSelectCompany(company)}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-surface-container-high transition-colors ${
                        company === selectedCompany
                          ? "text-primary font-medium"
                          : "text-on-surface-variant"
                      }`}
                    >
                      {company}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-on-surface-variant hover:bg-surface-container-high transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium gradient-primary text-on-primary shadow-ambient transition-all hover:shadow-ambient-lg">
              <Plus className="w-3.5 h-3.5" />
              New Chat
            </button>
          </div>
        </div>

        {/* Chat Window */}
        <ChatWindow messages={messages} isLoading={isLoading} />

        {/* Chat Input */}
        <ChatInput
          onSend={handleSend}
          onFileUpload={handleFileUpload}
          disabled={isLoading}
        />
      </div>

      {/* Source Panel */}
      <SourcePanel
        activeDocument={activeDocument || undefined}
        confidenceScore={confidenceScore}
        relatedIntelligence={relatedIntelligence}
      />
    </div>
  );
}
