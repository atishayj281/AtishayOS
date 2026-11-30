"use client";

import React from "react";
import { resumeData } from "@/content/resume";
import { MapPin, Mail, Github, Linkedin, Sparkles, CheckCircle2, Terminal } from "lucide-react";
import { AppId, useWindowManager } from "@/store/useWindowManager";

interface AboutAppProps {
  onOpenApp?: (id: AppId) => void;
}

export function AboutApp({ onOpenApp }: AboutAppProps) {
  const p = resumeData.personalInfo;
  const { openWindow } = useWindowManager();

  const handleOpenTerminal = () => {
    if (onOpenApp) {
      onOpenApp("terminal");
    } else {
      openWindow("terminal");
    }
  };

  return (
    <div className="space-y-6 select-text">
      {/* Header Profile Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/60 border border-slate-800 flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 relative overflow-hidden">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyan-500 to-emerald-400 p-0.5 shadow-glow shadow-cyan-500/30 flex-shrink-0">
          <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center font-bold text-3xl text-cyan-400">
            AJ
          </div>
        </div>

        <div className="flex-1 text-center md:text-left space-y-1">
          <div className="flex items-center justify-center md:justify-start space-x-2">
            <h1 className="text-xl font-bold text-slate-100">{p.name}</h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-950 text-cyan-400 border border-cyan-800/60">
              AI Engineer
            </span>
          </div>
          <p className="text-sm font-mono text-cyan-400">{p.title}</p>
          <div className="flex items-center justify-center md:justify-start space-x-4 text-xs text-slate-400 pt-1">
            <span className="flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>{p.location}</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>3 Years at Nagarro</span>
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2 flex-shrink-0">
          <button
            onClick={handleOpenTerminal}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-xs hover:bg-cyan-400 shadow-glow transition-all"
          >
            <Terminal className="w-4 h-4" />
            <span>Ask AI</span>
          </button>
        </div>
      </div>

      {/* Summary Box */}
      <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
        <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold flex items-center space-x-2">
          <span>// EXECUTIVE SUMMARY</span>
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed font-sans">{p.summary}</p>
      </div>

      {/* Core Competencies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 space-y-1.5">
          <div className="text-cyan-400 font-semibold flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span>RAG & Production LLMs</span>
          </div>
          <p className="text-slate-400 text-[11px] font-sans">
            LoRA/QLoRA fine-tuning on 140k+ FMEA data points, vLLM/Ollama local deployments, and LangSmith observability.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 space-y-1.5">
          <div className="text-emerald-400 font-semibold flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Agentic & Multi-Tenant</span>
          </div>
          <p className="text-slate-400 text-[11px] font-sans">
            LangGraph multi-agent workflows, AST-whitelisted Glasswork pipelines, and AEGIS multi-tenant RAG with RLS & Auth0.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 space-y-1.5">
          <div className="text-purple-400 font-semibold flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span>Full-Stack & Cloud</span>
          </div>
          <p className="text-slate-400 text-[11px] font-sans">
            FastAPI, React, Azure AI Search/Foundry, AWS, Oracle Cloud, Docker, Pinecone, PostgreSQL (RLS), and Stripe.
          </p>
        </div>
      </div>

      {/* Contact Quick Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-900/80 border border-slate-800">
        <div className="text-xs text-slate-300 font-mono">
          <span>Get in touch: </span>
          <a href={`mailto:${p.email}`} className="text-cyan-400 hover:underline">
            {p.email}
          </a>
        </div>
        <div className="flex items-center space-x-2">
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 border border-slate-700 transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={p.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 border border-slate-700 transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </div>
  );
}
