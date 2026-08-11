"use client";

import React, { useState } from "react";
import { resumeData } from "@/content/resume";
import { Cpu, Terminal, Database, Cloud, Code, Wrench, Sparkles, Server } from "lucide-react";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, React.ElementType> = {
  Languages: Code,
  "LLM & GenAI": Sparkles,
  "ML/DL": Cpu,
  "Backend & Full-Stack": Server,
  "Data & Vector Stores": Database,
  "Cloud & DevOps": Cloud,
  "Tools & Frameworks": Wrench,
};

export function SkillsApp() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...resumeData.skills.map((s) => s.category)];

  const filteredSkills =
    selectedCategory === "All"
      ? resumeData.skills
      : resumeData.skills.filter((s) => s.category === selectedCategory);

  return (
    <div className="space-y-5 select-text">
      {/* Task Manager Style Header */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400 shadow-glow">
            <Cpu className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
              SYSTEM HARDWARE & TECH STACK SPECS
            </h2>
            <p className="text-xs text-slate-400">
              Categorized technical skills & production tools
            </p>
          </div>
        </div>

        {/* Total stats */}
        <div className="flex items-center space-x-3 font-mono text-xs">
          <div className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400">
            <span>Categories: </span>
            <span className="font-bold">{resumeData.skills.length}</span>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 text-xs font-mono">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "px-3 py-1.5 rounded-lg border whitespace-nowrap transition-all",
              selectedCategory === cat
                ? "bg-cyan-500 text-slate-950 font-bold border-cyan-400 shadow-glow"
                : "bg-slate-900/60 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Category Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSkills.map((catGroup, idx) => {
          const Icon = categoryIcons[catGroup.category] || Code;

          return (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/30 transition-all space-y-3"
            >
              <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
                <div className="p-1.5 rounded-lg bg-cyan-950/60 text-cyan-400 border border-cyan-900">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-mono font-bold text-slate-200 tracking-wide">
                  {catGroup.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {catGroup.items.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 rounded-md text-xs font-sans bg-slate-950 text-slate-200 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
