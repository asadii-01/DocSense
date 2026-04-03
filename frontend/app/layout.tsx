import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import { UploadModalProvider } from "./contexts/UploadModalContext";
import UploadModal from "./components/UploadModal";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DocSense | AI Compliance Assistant",
  description:
    "Ask anything about any company's policies — get grounded, cited, and instant answers powered by RAG.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex bg-surface">
        <UploadModalProvider>
          <Sidebar />
          <main className="flex-1 min-h-screen overflow-y-auto">
            {children}
          </main>
          <UploadModal />
        </UploadModalProvider>
      </body>
    </html>
  );
}
