"use client";

import { Upload, MessageSquareText, FileSearch, Plus } from "lucide-react";
import { useUploadModal } from "@/app/contexts/UploadModalContext";
import { useRouter } from "next/navigation";

export default function QuickActions() {
  const { openModal } = useUploadModal();
  const router = useRouter();

  const actions = [
    {
      title: "Upload Document",
      description: "Index a new PDF into the knowledge base for instant AI analysis",
      icon: Upload,
      gradient: true,
      onClick: () => openModal(),
    },
    {
      title: "Ask AI Assistant",
      description: "Get instant, cited answers from your compliance documents",
      icon: MessageSquareText,
      gradient: false,
      onClick: () => router.push("/assistant"),
    },
    {
      title: "Browse Library",
      description: "View, filter, and manage all indexed policy documents",
      icon: FileSearch,
      gradient: false,
      onClick: () => router.push("/policy-library"),
    },
  ];

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/20 h-full">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-headline font-bold text-on-surface">
          Quick Actions
        </h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions.map((action, i) => {
          const Icon = action.icon;
          return (
            <button
              key={i}
              onClick={action.onClick}
              className={`group relative overflow-hidden rounded-xl p-5 text-left transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[200px] ${
                action.gradient
                  ? "sm:col-span-2 bg-gradient-to-br from-[#003527] to-[#064e3b] shadow-md hover:shadow-lg hover:scale-[1.01]"
                  : "bg-surface-container-low border border-outline-variant/15 hover:border-primary/30 hover:shadow-md hover:scale-[1.02]"
              }`}
            >
              {action.gradient && (
                <div className="absolute -right-6 -bottom-6 opacity-[0.08]">
                  <Icon className="w-28 h-28 text-white" />
                </div>
              )}
              <div
                className={`p-2.5 rounded-xl w-fit mb-4 transition-colors duration-300 ${
                  action.gradient
                    ? "bg-white/10"
                    : "bg-surface-container group-hover:bg-primary/10"
                }`}
              >
                <Icon
                  className={`w-8 h-8 ${
                    action.gradient
                      ? "text-[#b0f0d6]"
                      : "text-primary"
                  }`}
                />
              </div>
              <div className="relative z-10">
                <h4
                  className={`text-md font-bold mb-1 ${
                    action.gradient ? "!text-white" : "text-on-surface"
                  }`}
                >
                  {action.title}
                </h4>
                <p
                  className={`text-sm leading-relaxed ${
                    action.gradient
                      ? "text-[#95d3ba]"
                      : "text-on-surface-variant"
                  }`}
                >
                  {action.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
