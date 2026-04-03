"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck } from "lucide-react";
import AuthFooter from "../components/AuthFooter";
import { login, setAuthToken } from "@/lib/apiClient";

export default function LoginPage() {
  const router = useRouter();
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!emailOrUsername.trim() || !password.trim()) {
      setError("Please enter your credentials.");
      return;
    }

    try {
      setIsSubmitting(true);
      const token = await login({ username: emailOrUsername.trim(), password });
      setAuthToken(token.access_token);
      router.push("/dashboard");
      router.refresh();
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Unable to sign in. Please try again.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-surface">
      <div className="pointer-events-none absolute -left-16 -top-20 h-[560px] w-[512px] rounded-xl bg-[#b0f0d60a] blur-[105px]" />
      <div className="pointer-events-none absolute -bottom-20 right-[-64px] h-[560px] w-[512px] rounded-xl bg-[#6cf8bb03] blur-[105px]" />

      <main className="relative z-10 flex min-h-[calc(100vh-72px)] items-center justify-center px-6 py-16 sm:py-20">
        <div className="w-full max-w-[448px]">
          <div className="mb-10 flex flex-col items-center text-center">
            <div className="mb-6 grid h-14 w-14 place-items-center rounded-lg bg-primary shadow-[0_12px_28px_rgba(0,33,23,0.06)]">
              <ShieldCheck className="h-6 w-6 text-[#b0f0d6]" />
            </div>
            <h1 className="font-heading text-[24px] font-extrabold tracking-[-0.05em] text-primary">
              Emerald Sentinel
            </h1>
            <p className="mt-2 text-xs font-medium tracking-[0.2em] text-[#707974] uppercase">
              Compliance Intelligence
            </p>
          </div>

          <div className="rounded-lg border border-[#bfc9c303] bg-white p-8 shadow-[0_12px_28px_rgba(0,33,23,0.06)]">
            <div className="mb-8">
              <h2 className="font-heading text-[20px] font-bold leading-7 text-[#191c1e]">
                Log In
              </h2>
              <p className="mt-1 text-sm text-[#404944]">
                Access your compliance dashboard
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label
                  className="text-xs font-semibold tracking-[0.05em] text-[#404944]"
                  htmlFor="auth-username"
                >
                  Username
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#707974]" />
                  <input
                    id="auth-username"
                    type="text"
                    autoComplete="username"
                    value={emailOrUsername}
                    onChange={(event) => setEmailOrUsername(event.target.value)}
                    placeholder="name@company.com"
                    className="h-12 w-full rounded-[4px] border border-transparent bg-[#f3f4f6] px-10 text-base text-[#191c1e] outline-none transition focus:border-[#006c49]"
                  />
                </div>
              </div>

              <div className="space-y-2 pb-2">
                <div className="flex items-center justify-between">
                  <label
                    className="text-xs font-semibold tracking-[0.05em] text-[#404944]"
                    htmlFor="auth-password"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    className="text-xs font-semibold text-secondary hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#707974]" />
                  <input
                    id="auth-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="........"
                    className="h-12 w-full rounded-[4px] border border-transparent bg-[#f3f4f6] px-10 pr-10 text-base text-[#191c1e] outline-none transition focus:border-[#006c49]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#707974]"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {error ? (
                <div className="rounded-[4px] border border-[#ffdad6] bg-[#fff4f3] px-3 py-2 text-sm text-[#93000a]">
                  {error}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-primary font-heading text-base font-bold text-white shadow-[0_12px_28px_rgba(0,33,23,0.06)] transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Signing In..." : "Sign In"}
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-[#e1e2e4]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#707974]">
                  or continue with
                </span>
                <div className="h-px flex-1 bg-[#e1e2e4]" />
              </div>

              <button
                type="button"
                className="h-12 w-full rounded-[4px] border border-[#bfc9c30a] bg-[#edeef0] text-sm font-semibold text-[#191c1e] transition hover:bg-[#e7e8ea]"
              >
                Google
              </button>
            </form>
          </div>

          <div className="mt-8 flex items-center justify-center gap-1 text-sm text-[#404944]">
            <span>New to the platform?</span>
            <Link
              href="/signup"
              className="font-semibold text-secondary hover:underline"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </main>

      <AuthFooter />
    </div>
  );
}
