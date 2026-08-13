"use client";

import React from "react";
import { resumeData } from "@/content/resume";
import { FileText, Download, ExternalLink, Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

export function ResumeApp() {
  const p = resumeData.personalInfo;

  return (
    <div className="space-y-6 select-text">
      {/* Header bar with controls */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <FileText className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-mono font-bold text-slate-100">Atishay_Jain_Resume.pdf</span>
        </div>

        <div className="flex items-center space-x-2">
          <a
            href={`mailto:${p.email}?subject=Request%20PDF%20Resume`}
            className="flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs transition-all shadow-glow"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Request Official PDF</span>
          </a>
        </div>
      </div>

      {/* Styled Printable Document Container */}
      <div className="p-6 rounded-xl bg-slate-900/90 border border-slate-800 space-y-6 shadow-inner font-sans text-slate-200">
        {/* Document Header */}
        <div className="text-center space-y-2 border-b border-slate-800 pb-5">
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">{p.name}</h1>
          <p className="text-xs font-mono text-cyan-400">
            {p.email} | {p.phone} | {p.location}
          </p>
          <p className="text-xs font-mono text-slate-400">
            {p.github} | {p.linkedin}
          </p>
        </div>

        {/* Summary */}
        <div className="space-y-2">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1">
            Summary
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">{p.summary}</p>
        </div>

        {/* Skills */}
        <div className="space-y-2">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1">
            Skills
          </h2>
          <div className="space-y-1.5 text-xs text-slate-300">
            {resumeData.skills.map((s, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline">
                <span className="font-bold sm:w-40 text-slate-400 flex-shrink-0">{s.category}:</span>
                <span className="break-words">{s.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="space-y-4">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1">
            Experience
          </h2>
          {resumeData.experience.map((exp, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline text-xs gap-1">
                <span className="font-bold text-slate-100">
                  {exp.role} — {exp.company}, {exp.location}
                </span>
                <span className="font-mono text-slate-400">{exp.period}</span>
              </div>
              <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                {exp.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="leading-relaxed">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Projects */}
        <div className="space-y-4">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1">
            Projects
          </h2>
          {resumeData.projects.map((proj, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline text-xs gap-1">
                <span className="font-bold text-slate-100">{proj.title}</span>
                <a href={proj.link} target="_blank" rel="noopener noreferrer" className="font-mono text-cyan-400 break-all hover:underline">
                  {proj.link}
                </a>
              </div>
              <p className="text-[11px] font-mono text-slate-400">Stack: {proj.stack.join(", ")}</p>
              <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                {proj.description.map((d, dIdx) => (
                  <li key={dIdx} className="leading-relaxed">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Achievements & Education */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1">
              Achievements
            </h2>
            <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
              {resumeData.achievements.map((ach, idx) => (
                <li key={idx}>
                  {ach.title} ({ach.organization})
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1">
              Education
            </h2>
            <p className="text-xs text-slate-300">
              <span className="font-bold">{resumeData.education.degree}</span> —{" "}
              {resumeData.education.institution} ({resumeData.education.year}) — Grade:{" "}
              {resumeData.education.grade}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
