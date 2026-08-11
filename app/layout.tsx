import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atishay Jain — GenAI & LLM Engineer | AtishayOS Portfolio",
  description:
    "Interactive Desktop OS Portfolio of Atishay Jain, GenAI/LLM Engineer at Nagarro. Featuring RAG pipelines, fine-tuned Ollama models, Aegis Pipeline Studio, and an interactive AI terminal assistant.",
  keywords: [
    "Atishay Jain",
    "GenAI Engineer",
    "LLM Engineer",
    "Nagarro",
    "RAG Pipelines",
    "LangChain",
    "FastAPI",
    "React",
    "Aegis Pipeline Studio",
  ],
  authors: [{ name: "Atishay Jain" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#090d16] text-slate-100 antialiased select-none font-sans">
        {children}
      </body>
    </html>
  );
}
