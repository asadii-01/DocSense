"use client";

import { useRef, useEffect } from "react";
import { Bot, Sparkles } from "lucide-react";
import MessageBubble from "./MessageBubble";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Array<{
    company: string;
    source_file: string;
    page: number | string;
    snippet: string;
  }>;
  confidence_score?: number;
  confidence_hint?: string;
  timestamp?: Date;
}

interface ChatWindowProps {
  messages: ChatMessage[];
  isLoading?: boolean;
}

export default function ChatWindow({ messages, isLoading }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md animate-fade-in">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6 shadow-ambient">
            <Sparkles className="w-8 h-8 text-on-primary" />
          </div>
          <h2 className="font-heading text-2xl font-bold text-on-surface mb-3">
            AI Compliance Assistant
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-8">
            Ask questions about any company&apos;s policies. Select a company or
            upload a PDF to get started with instant, grounded answers.
          </p>
          <div className="grid grid-cols-1 gap-3">
            {[
              "Can I use the API to build a competing AI product?",
              "What data does Google collect about me?",
              "What content is not allowed on the App Store?",
            ].map((q, i) => (
              <button
                key={i}
                className="text-left text-sm px-4 py-3 rounded-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all duration-200 border border-outline-variant/10"
              >
                &ldquo;{q}&rdquo;
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}
      {isLoading && (
        <div className="flex items-start gap-3 animate-fade-in">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
            <Bot className="w-4 h-4 text-on-primary" />
          </div>
          <div className="bg-surface-container-lowest rounded-xl rounded-tl-none px-5 py-4 shadow-ambient">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-pulse-subtle" />
              <div
                className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-pulse-subtle"
                style={{ animationDelay: "0.3s" }}
              />
              <div
                className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-pulse-subtle"
                style={{ animationDelay: "0.6s" }}
              />
            </div>
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
