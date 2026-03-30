"use client";

import { FileText, TrendingUp, AlertTriangle, BookOpen } from "lucide-react";

interface SourcePanelProps {
  activeDocument?: {
    name: string;
    pages: number;
    size: string;
  };
  relatedIntelligence?: string[];
  confidenceScore?: number;
  isOpen?: boolean;
}

export default function SourcePanel({
  activeDocument,
  relatedIntelligence = [],
  confidenceScore,
  isOpen = true,
}: SourcePanelProps) {
  if (!isOpen) return null;

  return (
    <aside className="w-80 border-l border-outline-variant/15 bg-surface-container-lowest overflow-y-auto shrink-0 hidden xl:block">
      <div className="p-5 space-y-6">
        {/* Active Document */}
        {activeDocument && (
          <div className="animate-fade-in">
            <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.05em] text-on-surface-variant mb-3">
              Active Document
            </h3>
            <div className="bg-surface-container-low rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-on-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-on-surface truncate">
                    {activeDocument.name}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {activeDocument.pages} Pages • {activeDocument.size}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* AI Model Confidence */}
        {confidenceScore !== undefined && (
          <div className="animate-fade-in">
            <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.05em] text-on-surface-variant mb-3">
              AI Model Confidence
            </h3>
            <div className="bg-surface-container-low rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-4 h-4 text-primary-fixed-dim" />
                <span className="text-2xl font-heading font-bold text-primary">
                  {confidenceScore}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${confidenceScore}%`,
                    background: `linear-gradient(90deg, var(--primary) 0%, var(--primary-container) 100%)`,
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Related Intelligence */}
        {relatedIntelligence.length > 0 && (
          <div className="animate-fade-in">
            <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.05em] text-on-surface-variant mb-3">
              Related Intelligence
            </h3>
            <div className="space-y-2">
              {relatedIntelligence.map((item, index) => (
                <div
                  key={index}
                  className="bg-surface-container-low rounded-xl p-3.5 text-xs text-on-surface-variant leading-relaxed hover:bg-surface-container transition-colors duration-200 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-primary-fixed-dim mb-1.5 inline-block mr-1.5" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty state */}
        {!activeDocument && relatedIntelligence.length === 0 && (
          <div className="text-center py-12">
            <AlertTriangle className="w-8 h-8 text-outline mx-auto mb-3" />
            <p className="text-sm text-on-surface-variant">
              No document selected
            </p>
            <p className="text-xs text-outline mt-1">
              Select a company or upload a PDF to see related intelligence
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
