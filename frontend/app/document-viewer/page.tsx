"use client";

import { useState } from "react";
import {
  FileText,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  Shield,
  BookOpen,
  ZoomIn,
  ZoomOut,
  Download,
} from "lucide-react";

const documentSections = [
  {
    id: 1,
    title: "1. Scope of Application",
    content: `This Data Privacy & Security Policy ("Policy") establishes the framework and requirements for the collection, processing, storage, and transfer of personal data across all organizational units, subsidiaries, and third-party contractors operating under the authority of the Company.

This Policy applies to all employees, contractors, consultants, temporaries, and other workers at the Company, including all personnel affiliated with third parties. This Policy applies to all equipment that is owned or leased by the Company.

The scope extends to all forms of data processing, whether automated or manual, and covers data subjects across all jurisdictions in which the Company operates or offers services.`,
    page: 1,
  },
  {
    id: 2,
    title: "2. Data Processing Principles",
    content: `All processing of personal data shall adhere to the following fundamental principles:

a) Lawfulness, Fairness, and Transparency: Personal data shall be processed lawfully, fairly, and in a transparent manner in relation to the data subject.

b) Purpose Limitation: Personal data shall be collected for specified, explicit, and legitimate purposes and not further processed in a manner that is incompatible with those purposes.

c) Data Minimization: Personal data shall be adequate, relevant, and limited to what is necessary in relation to the purposes for which they are processed.

d) Accuracy: Personal data shall be accurate and, where necessary, kept up to date. Every reasonable step must be taken to ensure that personal data that are inaccurate are erased or rectified without delay.

e) Storage Limitation: Personal data shall be kept in a form which permits identification of data subjects for no longer than is necessary for the purposes for which the personal data are processed.`,
    page: 2,
  },
  {
    id: 3,
    title: "4.2 Third-Party Processing",
    content: `When personal data is transferred to or processed by third-party service providers, the following requirements apply:

i) All third-party processors must enter into a Data Processing Agreement (DPA) that includes standard contractual clauses approved by the relevant supervisory authority.

ii) Third-party processors shall be subject to regular audits (minimum annually) to verify compliance with data protection requirements.

iii) Transfer of personal data to jurisdictions outside the European Economic Area (EEA) shall only occur where adequate safeguards are in place, including but not limited to Standard Contractual Clauses (SCCs), Binding Corporate Rules (BCRs), or adequacy decisions.

iv) Any sub-processing arrangements must be pre-approved in writing by the data controller. The third-party processor remains fully liable for the acts and omissions of any sub-processor.`,
    page: 4,
    isHighlighted: true,
  },
  {
    id: 4,
    title: "5. Data Subject Rights",
    content: `The Company shall implement processes to facilitate the exercise of the following data subject rights:

a) Right of Access: Data subjects may request confirmation of whether their personal data is being processed and access to a copy of that data.

b) Right to Rectification: Data subjects may request correction of inaccurate personal data or completion of incomplete data.

c) Right to Erasure ("Right to be Forgotten"): Data subjects may request deletion of their personal data under certain circumstances.

d) Right to Restriction of Processing: Data subjects may request restriction of processing under certain conditions.

e) Right to Data Portability: Data subjects have the right to receive their personal data in a structured, commonly used, and machine-readable format.

f) Right to Object: Data subjects may object to processing based on legitimate interests or direct marketing purposes.`,
    page: 5,
  },
];

export default function DocumentViewerPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const totalPages = 48;

  return (
    <div className="flex h-screen">
      {/* Document Viewer */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-outline-variant/15 bg-surface-container-lowest">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <FileText className="w-4 h-4 text-on-primary" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-on-surface">
                Global Data Privacy Policy 2024.pdf
              </h2>
              <p className="text-[0.65rem] text-on-surface-variant">
                {totalPages} Pages • 2.4 MB • Google
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-surface-container-low rounded-lg px-2 py-1">
              <button
                onClick={() => setZoom(Math.max(50, zoom - 10))}
                className="p-1 text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs text-on-surface-variant font-medium min-w-[3rem] text-center">
                {zoom}%
              </span>
              <button
                onClick={() => setZoom(Math.min(200, zoom + 10))}
                className="p-1 text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            <button className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Document Content */}
        <div className="flex-1 overflow-y-auto bg-surface-container-low p-6 lg:p-8">
          <div
            className="max-w-3xl mx-auto bg-surface-container-lowest rounded-xl shadow-ambient p-8 lg:p-10"
            style={{ fontSize: `${zoom}%` }}
          >
            <h1 className="font-heading text-2xl font-bold text-primary mb-2">
              Data Privacy & Security Framework
            </h1>
            <p className="text-xs text-on-surface-variant mb-8 border-b border-outline-variant/15 pb-4">
              Effective Date: January 1, 2024 • Version 4.2 • Classification:
              Confidential
            </p>

            {documentSections.map((section) => (
              <div
                key={section.id}
                className={`mb-8 ${
                  section.isHighlighted
                    ? "bg-primary-fixed/10 -mx-4 px-4 py-4 rounded-lg border-l-3 border-primary"
                    : ""
                }`}
              >
                <h2 className="font-heading text-lg font-bold text-on-surface mb-3">
                  {section.title}
                </h2>
                <div className="text-sm text-on-surface-variant leading-relaxed whitespace-pre-line">
                  {section.content}
                </div>
                <p className="text-[0.6rem] text-outline mt-2">
                  Page {section.page}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Page Navigation */}
        <div className="flex items-center justify-center gap-3 px-6 py-3 border-t border-outline-variant/15 bg-surface-container-lowest">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors disabled:opacity-30"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs text-on-surface-variant font-medium">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() =>
              setCurrentPage(Math.min(totalPages, currentPage + 1))
            }
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors disabled:opacity-30"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <aside className="w-80 border-l border-outline-variant/15 bg-surface-container-lowest overflow-y-auto shrink-0 hidden xl:block">
        {/* Document Sections */}
        <div className="p-5 space-y-6">
          <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.05em] text-on-surface-variant mb-3">
            Document Sections
          </h3>
          <div className="space-y-1">
            {documentSections.map((section) => (
              <button
                key={section.id}
                className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-xs hover:bg-surface-container-high transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5 text-on-surface-variant shrink-0" />
                <span className="text-on-surface-variant truncate">
                  {section.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
