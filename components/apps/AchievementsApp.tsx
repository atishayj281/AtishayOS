"use client";

import React from "react";
import { resumeData } from "@/content/resume";
import { Trophy, Award, GraduationCap, Star, CheckCircle2 } from "lucide-react";

export function AchievementsApp() {
  return (
    <div className="space-y-6 select-text">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div>
          <h2 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Honors, Awards & Education</span>
          </h2>
          <p className="text-xs text-slate-400 font-mono">Recognitions from Nagarro & Academic Record</p>
        </div>
      </div>

      {/* Awards Showcase Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {resumeData.achievements.map((ach, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-amber-950/20 border border-amber-500/30 hover:border-amber-400/60 shadow-lg transition-all space-y-3 relative overflow-hidden group"
          >
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 group-hover:scale-110 transition-transform">
                {idx === 0 ? <Trophy className="w-6 h-6" /> : <Award className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-100 group-hover:text-amber-300 transition-colors">
                  {ach.title}
                </h3>
                <p className="text-xs text-amber-400/80 font-mono">{ach.organization}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Education Section */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
        <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-wider">
          <GraduationCap className="w-4 h-4 text-cyan-400" />
          <span>Academic Background</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 gap-2">
          <div>
            <h4 className="font-bold text-sm text-slate-100">{resumeData.education.degree}</h4>
            <p className="text-xs text-slate-400">{resumeData.education.institution}</p>
          </div>

          <div className="flex items-center space-x-3 font-mono text-xs text-slate-300">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700">
              Year: {resumeData.education.year}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold">
              Grade: {resumeData.education.grade}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
