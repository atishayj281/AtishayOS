"use client";

import React from "react";
import { resumeData } from "@/content/resume";
import { FolderGit2, ExternalLink, Github, Sparkles, Shield, Cpu, Layers } from "lucide-react";

export function ProjectsApp() {
  return (
    <div className="space-y-6 select-text">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div>
          <h2 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
            <span>Featured Engineering Projects</span>
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Production GenAI, Agentic Workflows & ML Infrastructure
          </p>
        </div>
        <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded-full border border-cyan-800">
          {resumeData.projects.length} Featured Projects
        </span>
      </div>

      {/* Project Cards Grid */}
      <div className="space-y-5">
        {resumeData.projects.map((proj, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/90 hover:border-cyan-500/40 transition-all space-y-4 group relative overflow-hidden"
          >
            {/* Ambient subtle glow for top project */}
            {idx === 0 && (
              <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            )}

            {/* Title & Link */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/60 pb-3">
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                  {proj.title}
                </h3>
                {proj.featured && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono bg-cyan-950 text-cyan-400 border border-cyan-800">
                    Featured
                  </span>
                )}
              </div>
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-cyan-400 border border-slate-700 hover:border-cyan-500/50 transition-all self-start sm:self-auto"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Repository</span>
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>
            </div>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-1.5">
              {proj.stack.map((t, tIdx) => (
                <span
                  key={tIdx}
                  className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-950 text-slate-300 border border-slate-800"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Bullet Highlights */}
            <ul className="space-y-2 text-xs text-slate-300">
              {proj.description.map((desc, dIdx) => (
                <li key={dIdx} className="flex items-start space-x-2.5">
                  <span className="text-cyan-400 font-bold mt-0.5">•</span>
                  <span className="leading-relaxed">{desc}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
