"use client";

import { Search, Bell } from "lucide-react";
import { useUploadModal } from "@/app/contexts/UploadModalContext";

export default function TopNav() {
    const { openModal } = useUploadModal();
  
  return (
    <header className="h-16 flex items-center justify-between px-8 bg-surface-container-lowest border-b border-outline-variant/15 sticky top-0 z-10 w-full">
      <div className="flex items-center bg-surface-container-low px-4 py-2 rounded-lg w-96 border border-outline-variant/20 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
        <Search className="w-4 h-4 text-on-surface-variant mr-3" />
        <input 
          type="text" 
          placeholder="Search policies, reports, or regulations..." 
          className="bg-transparent border-none outline-none text-sm w-full text-on-surface placeholder:text-on-surface-variant/60"
        />
      </div>
      <div className="flex items-center gap-4 shrink-0">
        <button onClick={() => openModal()} className="bg-primary text-on-primary px-4 py-2 rounded-lg text-sm font-semibold shadow-ambient hover:bg-primary-container transition-all">
          + Upload Document
        </button>
        <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full outline outline-2 outline-surface-container-lowest"></span>
        </button>
        <div className="w-9 h-9 rounded-full bg-surface-container-highest border border-outline-variant/30 overflow-hidden ml-2 cursor-pointer">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzRfRq9LvwO9ZWs6UIbdAxgRc6W451zy2KMnyr8c98HgSkiIbM9GG9ZNjW1XXx6DCEGADXmRFKbhTwkdQ2gX5k2B81VlyraMwZDRlbtHGBsDD-Uop8ZCuArbtvCpzWrfT8PiptPyBha5v9hAUxgrj18x4JX-oAiElNn_okuvuOY3-jB6s6wb4EObHpXGWwNV74qYsc7Z0GiiflI4ooGt8Hm0a7cuzXt932F8eeqLkEOKi2BVfasrXaRqx8D0xyZPXYazkpsb56WtY" alt="User Profile" className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
  );
}
