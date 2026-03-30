import Link from "next/link";

export default function AuthFooter() {
  return (
    <footer className="w-full border-t border-[#e2e8f040] bg-surface px-6 py-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 text-xs text-slate-500 md:flex-row">
        <p>© 2024 Emerald Sentinel Compliance. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="#" className="hover:text-slate-700 transition-colors">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-slate-700 transition-colors">
            Terms of Service
          </Link>
          <Link href="#" className="hover:text-slate-700 transition-colors">
            Contact Support
          </Link>
        </div>
      </div>
    </footer>
  );
}
