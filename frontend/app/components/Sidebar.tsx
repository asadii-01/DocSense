"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  LibraryBig,
  Bot,
  FileText,
  Settings,
  LogOut,
  Shield,
  Plus
} from "lucide-react";
import { logout } from "@/lib/apiClient";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/policy-library", label: "Policy Library", icon: LibraryBig },
  { href: "/assistant", label: "AI Assistant", icon: Bot },
  { href: "/document-viewer", label: "Document Viewer", icon: FileText },
];

const bottomItems = [{ href: "/settings", label: "Settings", icon: Settings }];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.replace("/");
    router.refresh();
  }

  if (pathname === "/" || pathname === "/login" || pathname === "/signup") {
    return null;
  }

  return (
    <aside className="w-64 min-h-screen flex flex-col bg-white border-r border-slate-200 shrink-0 rounded-r-xl shadow-[2px_0_14px_rgba(0,0,0,0.02)] z-10">
      {/* Logo */}
      <div className="px-6 pt-8 pb-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#004532] to-[#065f46] flex items-center justify-center shadow-sm">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-heading text-lg font-bold tracking-tight text-slate-900">
              DocSense
            </h1>
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.08em] text-slate-500">
              AI Compliance
            </p>
          </div>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.icon;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`group flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-[#d1fae5]/80 text-[#064e3b] font-medium shadow-sm ring-1 ring-[#064e3b]/5"
                      : "text-slate-600 font-medium hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 transition-colors ${
                      isActive
                        ? "text-[#064e3b]"
                        : "text-slate-500 group-hover:text-slate-700"
                    }`}
                  />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="px-4 pb-4">
        {/* New Analysis Button Area */}
        <div className="pb-4">
            <button
              onClick={() => router.push("/assistant")}
              className="w-full flex items-center justify-center gap-2 bg-[#004532] hover:bg-[#065f46] text-white px-4 py-3 rounded-xl text-sm font-bold transition-all shadow-md shadow-[#004532]/20"
            >
              <Plus className="w-4 h-4" />
              New Analysis
            </button>
        </div>

        {/* Bottom Navigation */}
        <div className="pt-4 border-t border-slate-200/80">
          <ul className="space-y-1">
            {bottomItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200"
                  >
                    <Icon className="w-5 h-5 shrink-0 text-slate-500" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200"
              >
                <LogOut className="w-5 h-5 shrink-0 text-slate-500" />
                Sign Out
              </button>
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
}
