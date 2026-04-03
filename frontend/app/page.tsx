"use client";

import Link from "next/link";
import { FaCirclePlay } from "react-icons/fa6";
import {
  MdForum,
  MdAutoAwesome,
  MdOutlineSecurity,
  MdOutlineVerifiedUser,
  MdAssessment,
  MdDifference,
  MdFormatQuote,
  MdMail,
  MdPublic,
} from "react-icons/md";
import { redirect, useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();
  return (
    <div className="bg-surface font-body text-on-surface min-h-screen">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-extrabold font-heading tracking-tight text-primary">
              DocSense
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push("/signup")}
              className="bg-surface-container-lowest text-primary border border-outline-variant/30 rounded-lg px-6 py-2.5 font-semibold text-sm hover:bg-success-container transition-all"
            >
              Sign Up
            </button>
            <button
              onClick={() => router.push("/login")}
              className="bg-primary text-on-primary text-sm font-semibold px-6 py-2.5 rounded-lg shadow-sm hover:opacity-90 transition-all"
            >
              Login
            </button>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div className="z-10">
              <span className="inline-block py-1 px-3 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold tracking-wider mb-6">
                NEXT-GEN COMPLIANCE
              </span>
              <h1 className="text-5xl lg:text-7xl font-heading font-extrabold text-primary leading-[1.1] mb-8">
                Master Your Compliance with{" "}
                <span className="text-secondary">AI-Driven Intelligence</span>
              </h1>
              <p className="text-lg text-on-surface-variant max-w-lg mb-10 leading-relaxed">
                Transform complex regulatory landscapes into actionable growth.
                DocSense leverages proprietary LLMs to automate risk, audit, and
                documentation at scale.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/dashboard"
                  className="bg-primary text-on-primary px-8 py-4 rounded-lg font-bold text-lg shadow-[0px_12px_32px_rgba(0,33,23,0.12)] hover:translate-y-[-2px] transition-all text-center"
                >
                  Start Free Trial
                </Link>
                <button className="opacity-30 bg-surface-container-lowest text-primary border border-outline-variant px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 hover:bg-success-container transition-all">
                  <span className="shrink-0">
                    <FaCirclePlay />
                  </span>
                  View Demo
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary-fixed/30 rounded-full blur-[100px]"></div>
              <div className="bg-surface-container-lowest rounded-xl shadow-[0px_32px_64px_rgba(0,33,23,0.08)] p-4 border border-outline-variant/10 relative z-10 w-full aspect-[4/3] bg-surface-container flex items-center justify-center overflow-hidden">
                <img
                  src="./hero-img.webp"
                  alt="Compliance Dashboard Mockup"
                  className="rounded-lg w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Trust & Logos */}
        <section className="py-12 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-xs font-bold text-on-surface-variant/60 tracking-[0.2em] mb-10 uppercase">
              TRUSTED BY GLOBAL REGULATORY LEADERS
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale">
              <img
                alt="Partner 1"
                className="h-8"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDE7eykYCQ96tC89g6bB5J8z7m_EDEIDIchLx5y4l1KE8QV1FlUZQ6cIQWo33i3kMcBCkC7EFGti6LSsW994YXU8Q_tIntQ6Syw1bjQAZoGGugzoPCAUsLExjhKMxTCYwoBFV22LKfUAgNao1XDH9ckB2WSFhZ6uMB7oG_JVHNKpxH_AIY70dEKgXM-mvaMKvMJPHajvFUE9oAkFcfL3twNZPeleHaRC-lLDGLB-HPrx9dsAoW2Y9Vyl3SNSkWYf-GxAp6maPwjUwU"
              />
              <img
                alt="Partner 2"
                className="h-8"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCf4aCoyaCkOqfPQyXngHqQiA8jwXRw2Uwlfi9ReYhLFuln-1dhDt75QbXki4T1_6JyCk2zTO9SkAI1gELJ69fmg81js81iOeMvKuSFrIvtPXmSjFHRwdk3RBo1nO5IGGdS8Hd1adJYZ-oceV1o-8VeilBn-a_IWTq2OAx0CCMFAyJ4QUZ3YDatVjfpWIk7-RS1D86OEUARzr3QbgBdWFFkeXR-Aw9fMv8Z9M3ztE648A5M7zqxTk2fEQuM8QtlVBi1yZGGTqu0mL4"
              />
              <img
                alt="Partner 3"
                className="h-8"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyIdR_bOe4BSlrl5hU6NyFWIP8c9BAf6G668eXT9Js5KtkltiyLRmS5xVclfzGwRXcY7KvK_bG_lDKT-WQsu8naa2KbZJ_a9_inx41OTN6Ve9g_NBPcc-w_FKGrmRZpOTd1GhOz2uusmy4DQsJgnptSxTF4sS6GpQnMIF9kEwcBjOS6VD-fF3YCFUxepCu5_ZcVB8dYDntlzYyMGE0ZYqngJZP-4eUo9RC78WqF7nY3iEww4C-osvNkvN1PA5SXD34SaY99NY4E6U"
              />
              <img
                alt="Partner 4"
                className="h-8"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOa7es1pr8JzVVoIekzzY4VDgJCEbn5UH5TnC_gq3750PzB6dt1Z_ocBRXPdo2hZlIB2mWwTAjVdXJujfvvrpaeCy-8sz0JOGU72NucvvnxU0AeAM6YgIe7iTD5kD6Qd6qBuF5F9oFJSQBn4hQ8IScJftxTcQiVPhIkSv1er_JDIEwbEY-FmJkhF5l6kqEf87kkyJfjahsRjbwoeu5tfUQB4p_HV3kkKRdupJ8og1tU35sy9oBUfrKTzcU6KLxVrQEai3f70ybvqE"
              />
              <img
                alt="Partner 5"
                className="h-8"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoU8qdXnEwHB52_H8zxF1ydTuYyjIM_9EaxEm-0DGeQv8GcIyypTSamrfE2o3KlKGW7oBstFiRPG-OEKAWryYZPSlvpPyYC_jFgY_uDHa0l5s4N2Y4zJS9B2LpvFuAhIVjEV1uMQTIul-8y6ZTt4Nw3vA_wI1df34Sx418tFSkeC6LW06PF5-gCI9-cluJN1hRX4znw7jERevpBmfwF-aoq65wjNArNU2mQvj2sh04IeXL8WfgccUe-7kAYnvd8clNi9p6WrHyUf4"
              />
            </div>
          </div>
        </section>

        {/* Core Capabilities - Bento Grid Layout */}
        <section className="py-32 bg-surface">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary mb-4">
                Enterprise-Grade AI Capabilities
              </h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">
                Engineered for high-consequence environments where accuracy
                isn't optional.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto">
              <div className="md:col-span-7 bg-surface-container-lowest p-10 rounded-xl shadow-sm border border-transparent hover:border-primary-fixed-dim transition-all">
                <div className="w-12 h-12 bg-primary-fixed/20 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-primary text-2xl">
                    <MdForum />
                  </span>
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary mb-4">
                  Natural Language Policy Queries
                </h3>
                <p className="text-on-surface-variant leading-relaxed mb-6">
                  Ask complex regulatory questions in plain English. Our AI
                  scans your entire policy library to provide cited, accurate
                  answers in seconds.
                </p>
                <div className="bg-surface-container-low p-4 rounded-lg">
                  <p className="text-xs font-bold text-primary mb-2 flex items-center gap-2">
                    <span className="text-[16px]">
                      <MdAutoAwesome />
                    </span>
                    AI SUGGESTION
                  </p>
                  <p className="text-sm italic text-on-surface-variant">
                    "Under the GDPR Article 17, this document requires an
                    updated data retention clause..."
                  </p>
                </div>
              </div>

              <div className="md:col-span-5 bg-primary text-on-primary p-10 rounded-xl shadow-[0_12px_32px_rgba(0,33,23,0.12)] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <span className="text-on-primary text-[120px]">
                    <MdOutlineSecurity />
                  </span>
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-on-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <span className="text-on-primary text-2xl">
                      <MdOutlineVerifiedUser />
                    </span>
                  </div>
                  <h3 className="text-2xl !text-on-primary font-headline font-bold mb-4">
                    Enterprise Security
                  </h3>
                  <p className="text-on-primary/80 leading-relaxed">
                    SOC2 Type II, HIPAA, and GDPR compliant. Your data is
                    isolated, encrypted, and never used to train public models.
                  </p>
                </div>
              </div>

              <div className="md:col-span-5 bg-surface-container-lowest p-10 rounded-xl shadow-sm border border-transparent hover:border-primary-fixed-dim transition-all">
                <div className="w-12 h-12 bg-primary-fixed/20 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-primary text-2xl">
                    <MdAssessment />
                  </span>
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary mb-4">
                  Automated Risk Assessment
                </h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Real-time monitoring of regulatory shifts. We flag potential
                  non-compliance before it becomes a liability. (Coming Soon)
                </p>
              </div>

              <div className="md:col-span-7 bg-surface-container-lowest p-10 rounded-xl shadow-sm border border-transparent hover:border-primary-fixed-dim transition-all">
                <div className="w-12 h-12 bg-primary-fixed/20 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-primary text-2xl">
                    <MdDifference />
                  </span>
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary mb-4">
                  Document Analysis &amp; Comparison
                </h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Upload two versions of a contract or policy and instantly see
                  a semantic diff highlighting legal risk changes, not just word
                  edits. (Coming Soon)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-32 bg-surface-container-low overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="lg:w-1/3">
                <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary mb-6">
                  Seamless Intelligence in 3 Steps
                </h2>
                <p className="text-on-surface-variant mb-8">
                  We've eliminated the friction of traditional compliance
                  management. Experience clarity from the first upload.
                </p>
                <button
                  onClick={() => redirect("/login")}
                  className="bg-primary text-on-primary px-8 py-4 rounded-lg font-bold shadow-[0_12px_32px_rgba(0,33,23,0.12)] hover:translate-y-[-2px] transition-all"
                >
                  Try Now
                </button>
              </div>
              <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Step 1 */}
                <div className="relative">
                  <div className="text-[120px] font-headline font-black text-primary/5 absolute -top-16 -left-4 select-none">
                    1
                  </div>
                  <div className="relative z-10 pt-4">
                    <h4 className="text-xl font-bold text-primary mb-3">
                      Upload Documents
                    </h4>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Securely ingest PDFs of any regulatory document.
                    </p>
                  </div>
                </div>
                {/* Step 2 */}
                <div className="relative">
                  <div className="text-[120px] font-headline font-black text-primary/5 absolute -top-16 -left-4 select-none">
                    2
                  </div>
                  <div className="relative z-10 pt-4">
                    <h4 className="text-xl font-bold text-primary mb-3">
                      AI Analyzes
                    </h4>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Our compliance-tuned models parse text for regulatory
                      alignment and risk vectors.
                    </p>
                  </div>
                </div>
                {/* Step 3 */}
                <div className="relative">
                  <div className="text-[120px] font-headline font-black text-primary/5 absolute -top-16 -left-4 select-none">
                    3
                  </div>
                  <div className="relative z-10 pt-4">
                    <h4 className="text-xl font-bold text-primary mb-3">
                      Get Instant Insights
                    </h4>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Chat with your documents and get instant answers to your
                      questions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="py-32 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="relative p-12 md:p-20 rounded-2xl bg-primary text-on-primary overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10">
                <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-secondary-fixed rounded-full blur-[80px]"></div>
              </div>
              <div className="relative z-10 text-center">
                <span className="text-8xl text-secondary-fixed-dim mb-8">
                  <MdFormatQuote className="mx-auto" />
                </span>
                <blockquote className="text-2xl md:text-3xl font-headline font-semibold leading-snug mb-10">
                  "DocSense has reduced our audit prep time by 70%. It's no
                  longer just a tool; it's a strategic partner that ensures we
                  stay ahead of global regulatory changes."
                </blockquote>
                <div className="flex items-center justify-center gap-4">
                  <img
                    alt="Sarah Jenkins"
                    className="w-16 h-16 rounded-full border-2 border-on-primary/20 object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzRfRq9LvwO9ZWs6UIbdAxgRc6W451zy2KMnyr8c98HgSkiIbM9GG9ZNjW1XXx6DCEGADXmRFKbhTwkdQ2gX5k2B81VlyraMwZDRlbtHGBsDD-Uop8ZCuArbtvCpzWrfT8PiptPyBha5v9hAUxgrj18x4JX-oAiElNn_okuvuOY3-jB6s6wb4EObHpXGWwNV74qYsc7Z0GiiflI4ooGt8Hm0a7cuzXt932F8eeqLkEOKi2BVfasrXaRqx8D0xyZPXYazkpsb56WtY"
                  />
                  <div className="text-left">
                    <p className="font-bold text-lg">Sarah Jenkins</p>
                    <p className="text-on-primary/60 text-sm">
                      Chief Compliance Officer, Meridian Global
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-highest pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between mb-20">
            <div>
              <span className="text-2xl font-extrabold font-headline tracking-tight text-primary mb-6 block">
                DocSense
              </span>
              <p className="text-on-surface-variant max-w-xs mb-6 text-sm">
                The leading AI-powered compliance platform for modern
                enterprises navigating complex regulatory waters.
              </p>
              <div className="flex gap-4">
                <span className="text-on-surface-variant text-2xl hover:text-primary cursor-pointer transition-colors">
                  <MdPublic />
                </span>
                <span className="text-on-surface-variant text-2xl hover:text-primary cursor-pointer transition-colors">
                  <MdMail />
                </span>
              </div>
            </div>
            <div className="mr-20">
              <h5 className="font-bold text-primary mb-6 text-sm uppercase tracking-widest">
                Company
              </h5>
              <ul className="space-y-4 text-sm text-on-surface-variant font-medium">
                <li>
                  <Link className="hover:text-primary" href="#">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary" href="#">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary" href="#">
                    Legal
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary" href="#">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-outline-variant/20 flex justify-center items-center gap-4 text-xs font-semibold text-on-surface-variant/60">
            <p>© 2026 DocSense AI Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
