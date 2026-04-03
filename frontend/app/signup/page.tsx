"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import AuthFooter from "../components/AuthFooter";
import { login, setAuthToken, signup } from "@/lib/apiClient";

interface SignupFormState {
  fullName: string;
  username: string;
  email: string;
  company: string;
  department: string;
  role: string;
  location: string;
  password: string;
  confirmPassword: string;
}

const INITIAL_STATE: SignupFormState = {
  fullName: "",
  username: "",
  email: "",
  company: "",
  department: "",
  role: "",
  location: "",
  password: "",
  confirmPassword: "",
};

function FieldLabel({ children }: { children: string }) {
  return (
    <label className="text-xs font-semibold tracking-[0.05em] text-[#707974]">
      {children}
    </label>
  );
}

function FieldInput({
  value,
  onChange,
  type = "text",
  placeholder,
  autoComplete,
}: {
  value: string;
  onChange: (next: string) => void;
  type?: string;
  placeholder: string;
  autoComplete?: string;
}) {
  return (
    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      type={type}
      placeholder={placeholder}
      autoComplete={autoComplete}
      className="h-12 w-full rounded-[4px] border border-transparent bg-[#edeef0] px-4 text-base text-[#191c1e] outline-none transition focus:border-[#006c49]"
    />
  );
}

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState<SignupFormState>(INITIAL_STATE);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const passwordHint = useMemo(() => {
    if (!form.password) return "Must be at least 12 characters with 1 symbol.";
    if (form.password.length < 12)
      return "Password should be at least 12 characters.";
    if (!/[^A-Za-z0-9]/.test(form.password))
      return "Include at least one symbol.";
    return "Password strength looks good.";
  }, [form.password]);

  function updateField<K extends keyof SignupFormState>(
    key: K,
    value: SignupFormState[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!form.fullName || !form.username || !form.email || !form.password) {
      setError("Please complete all required fields.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Password and confirm password must match.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError("Please enter a valid professional email.");
      return;
    }

    try {
      setIsSubmitting(true);

      await signup({
        full_name: form.fullName.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
        user_company: form.company.trim() || undefined,
        company_department: form.department.trim() || undefined,
        role: form.role.trim() || undefined,
        location: form.location.trim() || undefined,
      });

      const token = await login({
        username: form.username.trim(),
        password: form.password,
      });
      setAuthToken(token.access_token);
      router.push("/dashboard");
      router.refresh();
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Unable to create account. Please try again.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-surface">
      <div className="pointer-events-none absolute -left-16 -top-20 h-[452px] w-[512px] rounded-xl bg-[#b0f0d60a] blur-[105px]" />
      <div className="pointer-events-none absolute -bottom-24 right-[-64px] h-[452px] w-[512px] rounded-xl bg-[#a6f2d10a] blur-[105px]" />

      <main className="relative z-10 px-6 py-10 sm:py-[100px]">
        <section className="mx-auto w-full max-w-[1024px] overflow-hidden rounded-lg bg-[#edeef0] shadow-[0_12px_28px_rgba(0,33,23,0.06)] lg:grid lg:grid-cols-[426px_1fr]">
          <aside className="relative bg-primary px-10 py-12 text-white sm:px-16 sm:py-16">
            <div className="relative z-10 flex h-full flex-col justify-between gap-16">
              <div>
                <div className="mb-10 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-[2px] bg-[#6cf8bb]">
                    <ShieldCheck className="h-5 w-5 text-[#00714d]" />
                  </div>
                  <h1 className="font-heading text-2xl font-extrabold tracking-[-0.05em] !text-white">
                    Emerald Sentinel
                  </h1>
                </div>

                <h2 className="font-heading text-4xl font-extrabold leading-none !text-white sm:text-5xl">
                  Secure
                  <br />
                  Intelligence
                  <br />
                  for Global
                  <br />
                  Compliance.
                </h2>

                <p className="mt-8 max-w-[300px] text-lg leading-[1.625] text-[#95d3ba]">
                  Join the next generation of AI-driven compliance monitoring.
                  Manage risk with the precision of a curated digital arboretum.
                </p>
              </div>

              <div className="relative z-10 rounded-lg border border-[#bfc9c303] bg-[#064e3b29] p-6 backdrop-blur-[3.5px]">
                <div className="mb-3 flex items-center gap-3 text-[#6ffbbe]">
                  <ShieldCheck className="h-5 w-5" />
                  <span className="text-xs font-semibold tracking-[0.1em]">
                    TRUSTED SECURITY
                  </span>
                </div>
                <p className="text-sm leading-6 text-[#80bea6]">
                  &quot;The visibility Emerald Sentinel provides across our
                  international departments is unprecedented.&quot;
                </p>
                <p className="mt-3 text-xs font-semibold text-white">
                  Executive Director, Global Finance
                </p>
              </div>
            </div>
          </aside>

          <section className="bg-white px-6 py-10 sm:px-16 sm:py-16">
            <div className="max-w-[469px]">
              <header>
                <h3 className="font-heading text-3xl font-bold text-[#191c1e]">
                  Create your account
                </h3>
                <p className="mt-2 text-base font-medium text-[#404944]">
                  Please provide your professional details to get started.
                </p>
              </header>

              <form onSubmit={handleSubmit} className="mt-8 space-y-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <FieldLabel>Full Name</FieldLabel>
                    <FieldInput
                      value={form.fullName}
                      onChange={(value) => updateField("fullName", value)}
                      placeholder="Arthur Pendragon"
                      autoComplete="name"
                    />
                  </div>

                  <div className="space-y-2">
                    <FieldLabel>Username</FieldLabel>
                    <FieldInput
                      value={form.username}
                      onChange={(value) => updateField("username", value)}
                      placeholder="a.pendragon"
                      autoComplete="username"
                    />
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <FieldLabel>Professional Email</FieldLabel>
                    <FieldInput
                      value={form.email}
                      onChange={(value) => updateField("email", value)}
                      type="email"
                      placeholder="arthur@emerald-sentinel.com"
                      autoComplete="email"
                    />
                  </div>

                  <div className="space-y-2">
                    <FieldLabel>Company</FieldLabel>
                    <FieldInput
                      value={form.company}
                      onChange={(value) => updateField("company", value)}
                      placeholder="Camelot Solutions"
                    />
                  </div>

                  <div className="space-y-2">
                    <FieldLabel>Department</FieldLabel>
                    <FieldInput
                      value={form.department}
                      onChange={(value) => updateField("department", value)}
                      placeholder="Risk & Compliance"
                    />
                  </div>

                  <div className="space-y-2">
                    <FieldLabel>Role</FieldLabel>
                    <FieldInput
                      value={form.role}
                      onChange={(value) => updateField("role", value)}
                      placeholder="Senior Compliance Officer"
                    />
                  </div>

                  <div className="space-y-2">
                    <FieldLabel>Location</FieldLabel>
                    <FieldInput
                      value={form.location}
                      onChange={(value) => updateField("location", value)}
                      placeholder="London, UK"
                    />
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <FieldLabel>Password</FieldLabel>
                    <div className="relative">
                      <FieldInput
                        value={form.password}
                        onChange={(value) => updateField("password", value)}
                        type={showPassword ? "text" : "password"}
                        placeholder="............"
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((current) => !current)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#bfc9c3]"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5" />
                        ) : (
                          <Eye className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                    <p className="text-[10px] font-medium text-[#707974]">
                      {passwordHint}
                    </p>
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <FieldLabel>Confirm Password</FieldLabel>
                    <div className="relative">
                      <FieldInput
                        value={form.confirmPassword}
                        onChange={(value) =>
                          updateField("confirmPassword", value)
                        }
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="............"
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword((current) => !current)
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#bfc9c3]"
                        aria-label={
                          showConfirmPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-5 w-5" />
                        ) : (
                          <Eye className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {error ? (
                  <div className="rounded-[4px] border border-[#ffdad6] bg-[#fff4f3] px-3 py-2 text-sm text-[#93000a]">
                    {error}
                  </div>
                ) : null}

                <div className="space-y-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex h-14 w-full items-center justify-center gap-2 rounded-[4px] bg-primary px-6 font-heading text-base font-bold text-white shadow-[0_10px_16px_-3px_rgba(0,53,39,0.1)] transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "Creating Account..." : "Create Account"}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-sm text-[#404944]">
                    <span>Already have an account?</span>
                    <Link
                      href="/login"
                      className="font-semibold text-secondary hover:underline"
                    >
                      Log In
                    </Link>
                  </div>

                  <div className="h-px w-full bg-[#e7e8ea]" />

                  <p className="mx-auto max-w-[384px] text-center text-[10px] leading-4 text-[#707974]">
                    By creating an account, you agree to our Terms of Service.
                  </p>
                </div>
              </form>
            </div>
          </section>
        </section>
      </main>

      <AuthFooter />
    </div>
  );
}
