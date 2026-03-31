"use client";

import { Upload, MessageSquareText } from "lucide-react";
import { useUploadModal } from "@/app/contexts/UploadModalContext";

export default function QuickActions() {
    const { openModal } = useUploadModal();
  
  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Primary Action Card */}
      <div onClick={() => openModal()} className="flex-1 rounded-xl bg-gradient-to-br from-[#003527] to-[#064e3b] p-6 shadow-sm flex flex-col justify-between group cursor-pointer hover:shadow-md transition-all relative overflow-hidden">  
        <div className="absolute -right-6 -top-6 text-[#064e3b] opacity-50 transform rotate-12 group-hover:scale-110 transition-transform duration-500">
            <Upload className="w-32 h-32" />
        </div>
        <div className="relative z-10 mb-4">
          <Upload className="w-8 h-8 text-[#b0f0d6]" />
        </div>
        <div className="relative z-10">
          <h3 className="text-xl font-heading font-bold text-white mb-1 !text-on-primary">Upload New Policy</h3>
          <p className="text-sm text-[#95d3ba] font-medium">Instant AI analysis for risk mapping</p>
        </div>
      </div>

      {/* Secondary Action Card */}
      <div className="flex-1 rounded-xl bg-white p-6 shadow-[0_12px_28px_rgba(0,33,23,0.06)] flex flex-col justify-between group cursor-pointer hover:shadow-lg transition-all border border-transparent hover:border-slate-200">
        <div className="mb-4">
          <MessageSquareText className="w-8 h-8 text-[#006c49]" />
        </div>
        <div>
          <h3 className="text-xl font-heading font-bold text-[#003527] mb-1">Ask AI Assistant</h3>
          <p className="text-sm text-[#404944] font-medium">Get instant answers on compliance docs</p>
        </div>
      </div>
    </div>
  );
}
