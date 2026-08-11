"use client";

import React from "react";
import { resumeData } from "@/content/resume";
import { Briefcase, Calendar, MapPin, CheckCircle2, TrendingUp } from "lucide-react";

export function ExperienceApp() {
  return (
    <div className="space-y-6 select-text">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div>
          <h2 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <Briefcase className="w-4 h-4 text-cyan-400" />
            <span>Work Experience — Nagarro</span>
          </h2>
          <p className="text-xs text-slate-400 font-mono">Dehradun, India • 3+ Years Total</p>
        </div>
        <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-cyan-950 text-cyan-400 border border-cyan-800">
          Apr 2025 – Present
        </span>
      </div>

      {/* Timeline */}
      <div className="relative pl-6 space-y-8 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-cyan-500 before:via-emerald-500 before:to-slate-800">
        {resumeData.experience.map((exp, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline Node */}
            <div className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-slate-950 border-2 border-cyan-400 group-hover:bg-cyan-400 group-hover:shadow-glow transition-all" />

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/90 hover:border-cyan-500/40 transition-all space-y-3">
              {/* Role Title & Date */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <h3 className="text-base font-bold text-slate-100 flex items-center space-x-2">
                    <span>{exp.role}</span>
                    <span className="text-xs font-normal text-cyan-400 font-mono">@ {exp.company}</span>
                  </h3>
                  <div className="flex items-center space-x-3 text-xs text-slate-400 font-mono mt-0.5">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      <span>{exp.location}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      <span>{exp.period}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Bullet Points */}
              <ul className="space-y-2 text-xs text-slate-300">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start space-x-2.5">
                    <span className="text-cyan-400 font-bold mt-0.5">•</span>
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
