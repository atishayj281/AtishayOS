"use client";

import React, { useState } from "react";
import { resumeData } from "@/content/resume";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle2 } from "lucide-react";

export function ContactApp() {
  const p = resumeData.personalInfo;

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${p.email}?subject=${encodeURIComponent(
      subject || "Opportunity / Inquiry for Atishay Jain"
    )}&body=${encodeURIComponent(message)}`;
    window.open(mailtoUrl, "_blank");
  };

  return (
    <div className="space-y-6 select-text">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div>
          <h2 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <Mail className="w-4 h-4 text-cyan-400" />
            <span>Contact & Inquiries</span>
          </h2>
          <p className="text-xs text-slate-400 font-mono">Direct Communication Channels</p>
        </div>
      </div>

      {/* Contact Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <a
          href={`mailto:${p.email}`}
          className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900 transition-all text-center space-y-1 group"
        >
          <Mail className="w-5 h-5 text-cyan-400 mx-auto group-hover:scale-110 transition-transform" />
          <div className="text-xs font-mono font-bold text-slate-200 truncate">Email</div>
          <div className="text-[11px] text-cyan-400 truncate">{p.email}</div>
        </a>

        <a
          href={p.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900 transition-all text-center space-y-1 group"
        >
          <Linkedin className="w-5 h-5 text-cyan-400 mx-auto group-hover:scale-110 transition-transform" />
          <div className="text-xs font-mono font-bold text-slate-200 truncate">LinkedIn</div>
          <div className="text-[11px] text-slate-400 truncate">{p.linkedinUsername}</div>
        </a>

        <a
          href={p.github}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900 transition-all text-center space-y-1 group"
        >
          <Github className="w-5 h-5 text-slate-200 mx-auto group-hover:scale-110 transition-transform" />
          <div className="text-xs font-mono font-bold text-slate-200 truncate">GitHub</div>
          <div className="text-[11px] text-slate-400 truncate">{p.githubUsername}</div>
        </a>
      </div>

      {/* Send Message Form */}
      <form onSubmit={handleSendEmail} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
        <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
          // SEND DIRECT MESSAGE
        </h3>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Subject</label>
            <input
              type="text"
              placeholder="e.g. LLM Engineer Opportunity at [Company]"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/60"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Message</label>
            <textarea
              rows={4}
              placeholder="Hi Atishay, we saw your portfolio and would like to discuss..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/60"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs transition-all shadow-glow"
        >
          <Send className="w-4 h-4" />
          <span>Launch Mail Client</span>
        </button>
      </form>
    </div>
  );
}
