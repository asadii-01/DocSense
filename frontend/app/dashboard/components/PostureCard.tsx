import { Shield } from "lucide-react";
import { MdAutoAwesome } from "react-icons/md";

export default function PostureCard() {
  return (
    <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-2xl p-8 shadow-sm border border-outline-variant/20 flex flex-col md:flex-row items-center gap-8">
      {/* Donut Chart */}
      <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
        <svg
          className="w-full h-full transform -rotate-90"
          viewBox="0 0 100 100"
        >
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="12"
            className="text-surface-container-high"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="12"
            strokeDasharray="251.2"
            strokeDashoffset="37.68" /* 85% of 251.2 */
            strokeLinecap="round"
            className="text-primary"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-headline font-bold text-on-surface leading-none md:mt-1">
            85%
          </span>
          <span className="text-[0.65rem] font-bold text-on-surface-variant tracking-widest mt-1">
            HEALTH
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 text-center md:text-left">
        <div className="flex items-center gap-2 rounded-lg bg-primary-fixed/80 px-2 py-1 w-fit mb-2">
          <MdAutoAwesome />
          <p className="text-sm font-bold text-on-surface-variant tracking-widest mt-1">
            AI Optimized
          </p>
        </div>
        <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
          <h2 className="text-4xl font-headline font-bold text-on-surface">
            Compliance Posture: Strong
          </h2>
        </div>
        <p className="text-on-surface-variant mb-6 text-sm leading-relaxed max-w-xl mx-auto md:mx-0">
          Your organization's regulatory alignment is exceptionally stable. Last
          scan completed 15 minutes ago. No critical global compliance drifts
          detected across active frameworks.
        </p>
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
          <button className="bg-primary text-on-primary px-5 py-2.5 rounded-lg text-sm font-semibold shadow-ambient hover:bg-primary-container transition-all">
            View Full Report
          </button>
          <button className="bg-surface-container-lowest text-on-surface-variant border border-outline-variant/30 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-surface-container hover:text-on-surface transition-all">
            Audit History
          </button>
        </div>
      </div>
    </div>
  );
}
