"use client";

import { useEffect, useState } from "react";
import { getCurrentUser } from "@/lib/apiClient";
import type { UserResponse } from "@/lib/types";
import { Sparkles } from "lucide-react";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function getDateString(): string {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function WelcomeHero() {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentUser()
      .then(setUser)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const firstName = user?.full_name?.split(" ")[0] || user?.username || "there";

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#003527] via-[#064e3b] to-[#0a6e52] p-8 shadow-ambient-lg">
      {/* Decorative elements */}
      <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/[0.04]" />
      <div className="absolute right-20 bottom-0 w-32 h-32 rounded-full bg-white/[0.03]" />
      <div className="absolute left-1/2 top-0 w-72 h-72 rounded-full bg-[#b0f0d6]/[0.04] blur-3xl" />

      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#b0f0d6]" />
              <span className="text-xs font-semibold text-[#b0f0d6] tracking-wide">
                AI-Powered Compliance
              </span>
            </div>
          </div>
          {loading ? (
            <div className="space-y-3">
              <div className="h-9 w-72 rounded-lg bg-white/10 animate-pulse" />
              <div className="h-5 w-48 rounded-md bg-white/10 animate-pulse" />
            </div>
          ) : (
            <>
              <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight !text-white">
                {getGreeting()}, {firstName}
              </h1>
              <p className="text-[#95d3ba] mt-2 text-sm">
                {getDateString()} · {user?.role || "Compliance Analyst"}
                {user?.company_department
                  ? ` · ${user.company_department}`
                  : ""}
              </p>
            </>
          )}
        </div>
        {!loading && user && (
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3 border border-white/10">
            <div className="w-11 h-11 rounded-full bg-[#b0f0d6] flex items-center justify-center text-[#003527] font-bold text-lg shrink-0">
              {user.full_name?.[0]?.toUpperCase() ||
                user.username?.[0]?.toUpperCase() ||
                "?"}
            </div>
            <div>
              <p className="text-white text-sm font-semibold">
                {user.full_name}
              </p>
              <p className="text-[#95d3ba] text-xs">{user.email}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
