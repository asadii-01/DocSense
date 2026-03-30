"use client";

import { useState } from "react";
import { Bot, User, CheckCircle, ChevronDown, ChevronUp, FileText } from "lucide-react";
import type { ChatMessage } from "./ChatWindow";

interface MessageBubbleProps {
  message: ChatMessage;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const [showSources, setShowSources] = useState(false);
  const isUser = message.role === "user";

  return (
    <div
      className={`flex items-start gap-3 animate-fade-in ${
        isUser ? "flex-row-reverse" : ""
      }`}
    >
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
          isUser
            ? "bg-secondary text-on-secondary"
            : "gradient-primary"
        }`}
      >
        {isUser ? (
          <User className="w-4 h-4 text-white" />
        ) : (
          <Bot className="w-4 h-4 text-on-primary" />
        )}
      </div>

      {/* Message Content */}
      <div
        className={`max-w-[75%] ${
          isUser
            ? "bg-primary text-on-primary rounded-xl rounded-tr-none"
            : "bg-surface-container-lowest text-on-surface rounded-xl rounded-tl-none shadow-ambient"
        } px-5 py-4`}
      >
        {/* Answer text */}
        <div className="text-sm leading-relaxed whitespace-pre-wrap">
          {message.content}
        </div>

        {/* Confidence hint */}
        {message.confidence_hint && (
          <div className="mt-3 px-3 py-2 rounded-md bg-error-container/40 text-on-error-container text-xs">
            {message.confidence_hint}
          </div>
        )}

        {/* Sources toggle */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="mt-3 pt-3 border-t border-outline-variant/15">
            <button
              onClick={() => setShowSources(!showSources)}
              className="flex items-center gap-2 text-xs font-medium text-primary-fixed-dim hover:text-primary transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              Sources & Citations ({message.sources.length})
              {showSources ? (
                <ChevronUp className="w-3 h-3" />
              ) : (
                <ChevronDown className="w-3 h-3" />
              )}
            </button>

            {showSources && (
              <div className="mt-2 space-y-2">
                {message.sources.map((source, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 px-3 py-2 rounded-md bg-surface-container-low text-xs"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-on-surface">
                        {source.company} — {source.source_file}
                        {source.page !== "N/A" && `, Page ${source.page}`}
                      </p>
                      <p className="text-on-surface-variant mt-0.5 line-clamp-2">
                        {source.snippet}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Confidence score */}
        {!isUser && message.confidence_score !== undefined && (
          <div className="mt-2 flex items-center gap-2 text-[0.65rem] text-on-surface-variant">
            <div className="w-16 h-1.5 rounded-full bg-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-primary-fixed-dim transition-all duration-500"
                style={{ width: `${message.confidence_score}%` }}
              />
            </div>
            <span>{message.confidence_score}% confidence</span>
          </div>
        )}
      </div>
    </div>
  );
}
