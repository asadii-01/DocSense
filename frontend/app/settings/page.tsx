"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  User,
  ShieldCheck,
  Building,
  Info,
  Activity,
  Bell,
  Eye,
  Briefcase,
  MapPin,
} from "lucide-react";
import * as api from "@/lib/apiClient";
import type { PreferencesUpdateRequest } from "@/lib/types";

const DEFAULT_TOGGLES = {
  twoFactor: true,
  emailNotifications: true,
  activityLog: true,
  analytics: false,
};

export default function SettingsPage() {
  // Profile State
  const [profileData, setProfileData] = useState({
    fullName: "",
    email: "",
    role: "",
    department: "",
    location: "",
    company: "",
  });

  const [toggles, setToggles] = useState(DEFAULT_TOGGLES);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setIsLoading(true);
        const user = await api.getCurrentUser();
        setProfileData({
          fullName: user.full_name || "",
          email: user.email || "",
          role: user.role || "",
          department: user.company_department || "",
          location: user.location || "",
          company: user.selected_company || "",
        });
        setToggles({ ...DEFAULT_TOGGLES, ...(user.preferences || {}) });
        setStatusMessage(null);
      } catch (error) {
        setStatusMessage(
          error instanceof Error
            ? `Failed to load user settings: ${error.message}`
            : "Failed to load user settings"
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadSettings();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async () => {
    try {
      setIsSaving(true);
      const updated = await api.updateCurrentUser({
        full_name: profileData.fullName,
        email: profileData.email,
        role: profileData.role,
        company_department: profileData.department,
        location: profileData.location,
        selected_company: profileData.company || undefined,
      });

      setProfileData((prev) => ({
        ...prev,
        fullName: updated.full_name || prev.fullName,
        email: updated.email || prev.email,
        role: updated.role || "",
        department: updated.company_department || "",
        location: updated.location || "",
        company: updated.selected_company || "",
      }));

      setStatusMessage("Profile saved successfully.");
    } catch (error) {
      setStatusMessage(
        error instanceof Error
          ? `Failed to save profile: ${error.message}`
          : "Failed to save profile"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggle = async (key: keyof typeof toggles) => {
    const next = { ...toggles, [key]: !toggles[key] };
    setToggles(next);

    try {
      const payload = { [key]: next[key] } as PreferencesUpdateRequest;
      await api.updatePreferences(payload);
      setStatusMessage("Preferences updated.");
    } catch (error) {
      setToggles(toggles);
      setStatusMessage(
        error instanceof Error
          ? `Failed to update preference: ${error.message}`
          : "Failed to update preference"
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] p-8 lg:p-12 pb-24 w-full text-slate-900">
      {/* Hero Header Banner */}
      <div className="mx-auto max-w-[1200px] mb-8">
        <h2 className="text-xl font-heading font-bold text-[#003527] mb-6">
          User Settings
        </h2>
        {isLoading && (
          <p className="text-sm text-slate-600 mb-4">Loading settings...</p>
        )}
        {statusMessage && (
          <p className="text-sm text-slate-700 mb-4">{statusMessage}</p>
        )}

        {/* Profile Banner */}
        <div className="rounded-xl overflow-hidden relative shadow-sm ring-1 ring-black/5 bg-[#003527]">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#003527] to-[#006c49]"></div>

          {/* Subtle Decorative Image (Unsplash placeholder) */}
          <div className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none">
            <Image
              src="https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1200&auto=format&fit=crop"
              alt="Decorative abstract"
              fill
              className="object-cover"
            />
          </div>

          <div className="px-8 pb-8 pt-24 flex flex-col md:flex-row md:items-end justify-between relative z-10 gap-6">
            <div className="flex flex-col md:flex-row md:items-end gap-6">
              <div className="w-24 h-24 rounded-2xl bg-white p-1 shadow-md shrink-0 mb-[-12px] relative z-20">
                <div className="w-full h-full rounded-xl overflow-hidden relative bg-slate-200">
                  <Image
                    src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=256&auto=format&fit=crop"
                    alt="Avatar"
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="mb-2 w-full text-white">
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-3xl font-heading font-bold !text-white tracking-tight">
                    {profileData.fullName}
                  </h1>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase bg-[#a6f2d1] text-[#003527]">
                    PRO
                  </span>
                </div>
                <p className="text-emerald-100/80 font-medium text-sm">
                  {profileData.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Settings Cards Grid */}
      <div className="mx-auto max-w-[1200px] grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        {/* Card 1: Personal Information */}
        <div className="bg-white rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] p-8 ring-1 ring-black/5 flex flex-col gap-8 h-full">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#ecfdf5] flex items-center justify-center shrink-0">
              <User className="w-5 h-5 text-[#006c49]" />
            </div>
            <h3 className="text-base font-heading font-bold text-[#003527] leading-snug">
              Personal
              <br />
              Information
            </h3>
          </div>

          <div className="flex flex-col gap-6 flex-1">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={profileData.fullName}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-medium text-slate-900 focus:border-[#006c49] focus:ring-[#006c49] outline-none transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={profileData.email}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-medium text-slate-900 focus:border-[#006c49] focus:ring-[#006c49] outline-none transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                Role
              </label>
              <input
                type="text"
                name="role"
                value={profileData.role}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-medium text-slate-900 focus:border-[#006c49] focus:ring-[#006c49] outline-none transition-all"
              />
            </div>
          </div>

          <button
            onClick={handleSaveProfile}
            disabled={isSaving}
            className="w-full py-3 rounded-lg bg-[#f3f4f6] hover:bg-[#e5e7eb] text-slate-700 font-bold text-sm transition-all mt-auto flex items-center justify-center disabled:opacity-60"
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        {/* Card 2: Security & Authentication */}
        <div className="bg-white rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] p-8 ring-1 ring-black/5 flex flex-col gap-8 h-full">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#ecfdf5] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#006c49]" />
            </div>
            <h3 className="text-base font-heading font-bold text-[#003527] leading-snug">
              Security &<br />
              Authentication
            </h3>
          </div>

          <div className="flex flex-col gap-8 flex-1">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-slate-900">
                  Password
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  Last changed 3 months ago
                </span>
              </div>
              <button className="px-4 py-2 rounded-md bg-[#f3f4f6] text-slate-700 font-bold text-xs hover:bg-[#e5e7eb] transition-colors shrink-0">
                Change
              </button>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-slate-900">
                  Two-Factor Auth
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  Via Authenticator App
                </span>
              </div>
              <button
                onClick={() => handleToggle("twoFactor")}
                className={`px-4 py-2 rounded-md font-bold text-xs transition-colors shrink-0 ${
                  toggles.twoFactor
                    ? "bg-[#ecfdf5] text-[#006c49]"
                    : "bg-[#f3f4f6] text-slate-700 hover:bg-[#e5e7eb]"
                }`}
              >
                {toggles.twoFactor ? "Enabled" : "Enable"}
              </button>
            </div>
          </div>

          <div className="rounded-lg bg-[#a6f2d1] p-4 flex gap-3 mt-auto">
            <div className="mt-0.5 shrink-0">
              <Info className="w-4 h-4 text-[#003527]" />
            </div>
            <p className="text-[#002116] text-xs font-semibold leading-relaxed">
              Your account security is exceptional. No anomalous login attempts
              detected in the last 30 days.
            </p>
          </div>
        </div>

        {/* Card 3: Organization Details */}
        <div className="bg-white rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] p-8 ring-1 ring-black/5 flex flex-col gap-8 h-full">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#ecfdf5] flex items-center justify-center shrink-0">
              <Building className="w-5 h-5 text-[#006c49]" />
            </div>
            <h3 className="text-base font-heading font-bold text-[#003527] leading-snug">
              Organization
              <br />
              Details
            </h3>
          </div>

          <div className="flex flex-col gap-6 flex-1">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                Company / Entity
              </label>
              <div className="flex items-center gap-3 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2.5">
                <Building className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  name="company"
                  value={profileData.company}
                  onChange={handleInputChange}
                  className="bg-transparent text-sm font-medium text-slate-900 focus:outline-none w-full"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                Department
              </label>
              <div className="flex items-center gap-3 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2.5">
                <Briefcase className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  name="department"
                  value={profileData.department}
                  onChange={handleInputChange}
                  className="bg-transparent text-sm font-medium text-slate-900 focus:outline-none w-full"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                Primary Location
              </label>
              <div className="flex items-center gap-3 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2.5">
                <MapPin className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  name="location"
                  value={profileData.location}
                  onChange={handleInputChange}
                  className="bg-transparent text-sm font-medium text-slate-900 focus:outline-none w-full"
                />
              </div>
            </div>
          </div>

          {/* Fills space at bottom */}
          <div className="h-11"></div>
        </div>
      </div>

      {/* Bottom Asymmetric Section */}
      <div className="mx-auto max-w-[1200px] grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Side: Activity Insight (Wide) */}
        <div className="xl:col-span-7 bg-[#003527] rounded-xl p-8 lg:p-10 relative overflow-hidden flex flex-col justify-between">
          {/* Decorative Background Blur */}
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-[#006c49] rounded-full blur-[64px] opacity-40 mix-blend-screen pointer-events-none"></div>

          <div className="relative z-10 max-w-lg mb-8">
            <h3 className="text-xl font-heading font-bold !text-white mb-3">
              Compliance Activity Insight
            </h3>
            <p className="text-[#a6f2d1] text-sm font-medium leading-relaxed opacity-90">
              Your recent policy checks show a 94% alignment with SOC2 Type II
              guidelines. Keep maintaining this standard to achieve full
              compliance certification by Q3.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-6 pt-6 border-t border-white/10">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold tracking-widest uppercase text-white/50">
                Policies Scanned
              </span>
              <span className="text-2xl font-black font-heading text-white">
                412
              </span>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold tracking-widest uppercase text-white/50">
                Current Streak
              </span>
              <span className="text-2xl font-black font-heading text-white">
                14 Days
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: System Preferences (Narrow) */}
        <div className="xl:col-span-5 bg-[#e1e2e4] rounded-xl p-8 lg:p-10 flex flex-col gap-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] border border-white/20">
          <h3 className="text-base font-heading font-bold text-[#003527]">
            System Preferences
          </h3>

          <div className="flex flex-col gap-6">
            {/* Preference 1 */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-black/5">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-[#006c49]" />
                <span className="text-sm font-bold text-slate-800">
                  Email Notifications
                </span>
              </div>
              <button
                onClick={() => handleToggle("emailNotifications")}
                className={`relative w-9 h-5 rounded-full transition-colors shrink-0 ${toggles.emailNotifications ? "bg-[#003527]" : "bg-slate-300"}`}
              >
                <div
                  className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${toggles.emailNotifications ? "translate-x-4" : "translate-x-0"}`}
                ></div>
              </button>
            </div>

            {/* Preference 2 */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-black/5">
              <div className="flex items-center gap-3">
                <Activity className="w-4 h-4 text-[#006c49]" />
                <span className="text-sm font-bold text-slate-800">
                  Activity Analytics
                </span>
              </div>
              <button
                onClick={() => handleToggle("analytics")}
                className={`relative w-9 h-5 rounded-full transition-colors shrink-0 ${toggles.analytics ? "bg-[#003527]" : "bg-slate-300"}`}
              >
                <div
                  className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${toggles.analytics ? "translate-x-4" : "translate-x-0"}`}
                ></div>
              </button>
            </div>

            {/* Preference 3 */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Eye className="w-4 h-4 text-[#006c49]" />
                <span className="text-sm font-bold text-slate-800">
                  Public Profile
                </span>
              </div>
              <button className="text-xs font-bold text-[#006c49] hover:underline">
                Configure
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
