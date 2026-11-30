import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Atishay Jain — AI Engineer | AtishayOS Portfolio",
  description:
    "Interactive Desktop OS Portfolio of Atishay Jain, AI Engineer at Nagarro. Featuring production RAG pipelines, LoRA fine-tuning, LangGraph multi-agent workflows, AEGIS Multi-Tenant RAG, Glasswork Agentic Data Platform, and an interactive AI assistant.",
  keywords: [
    "Atishay Jain",
    "AI Engineer",
    "GenAI Engineer",
    "LLM Engineer",
    "Nagarro",
    "RAG Pipelines",
    "LangGraph",
    "LangSmith",
    "FastAPI",
    "React",
    "AEGIS",
    "Glasswork",
  ],
  authors: [{ name: "Atishay Jain" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${fontSans.variable} ${fontMono.variable}`}>
      <body className="bg-[#090d16] text-slate-100 antialiased select-none font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
