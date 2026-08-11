"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  User,
  Briefcase,
  FolderGit2,
  Cpu,
  Terminal,
  Trophy,
  Mail,
  FileText,
  Github,
  Linkedin,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { useWindowManager, AppId } from "@/store/useWindowManager";
import { resumeData } from "@/content/resume";

const appList: { id: AppId; name: string; desc: string; icon: React.ElementType; badge?: string }[] = [
  { id: "about", name: "About Me", desc: "Profile summary & location", icon: User },
  { id: "experience", name: "Experience", desc: "Nagarro career timeline", icon: Briefcase },
  { id: "projects", name: "Projects", desc: "Aegis Pipeline, Design-Flair & SuperGinger", icon: FolderGit2 },
  { id: "skills", name: "Skills & System Specs", desc: "Tech stack & tools breakdown", icon: Cpu },
  { id: "terminal", name: "Ask Atishay (AI)", desc: "Interactive RAG assistant", icon: Terminal, badge: "AI" },
  { id: "achievements", name: "Achievements", desc: "Awards & recognitions", icon: Trophy },
  { id: "contact", name: "Contact", desc: "Email, LinkedIn, GitHub", icon: Mail },
  { id: "resume", name: "Resume PDF", desc: "View / Download resume document", icon: FileText, badge: "PDF" },
];

export function StartMenu() {
  const { startMenuOpen, toggleStartMenu, openWindow } = useWindowManager();
  const [searchQuery, setSearchQuery] = useState("");

  if (!startMenuOpen) return null;

  const filteredApps = appList.filter(
    (app) =>
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
        className="fixed bottom-14 left-4 w-96 max-w-[calc(100vw-32px)] bg-slate-950/90 border border-slate-700/60 rounded-2xl shadow-2xl glass-panel z-50 overflow-hidden text-slate-200"
      >
        {/* Header Profile Card */}
        <div className="p-4 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/50 border-b border-slate-800 flex items-center space-x-3">
          <div className="w-11 h-11 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400 font-bold text-lg shadow-glow">
            AJ
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-slate-100 truncate text-sm">{resumeData.personalInfo.name}</h3>
            <p className="text-xs text-cyan-400 font-mono truncate">{resumeData.personalInfo.title}</p>
          </div>
          <a
            href={resumeData.personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors"
            title="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>

        {/* Search Bar */}
        <div className="p-3 border-b border-slate-800/80">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search apps or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/80 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 transition-colors"
              autoFocus
            />
          </div>
        </div>

        {/* App List Grid */}
        <div className="p-2 max-h-72 overflow-y-auto space-y-1">
          {filteredApps.map((app) => {
            const Icon = app.icon;
            return (
              <button
                key={app.id}
                onClick={() => openWindow(app.id)}
                className="w-full flex items-center space-x-3 p-2.5 rounded-xl hover:bg-slate-900/90 hover:border-slate-700/50 border border-transparent transition-all text-left group"
              >
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 group-hover:border-cyan-500/50 group-hover:shadow-glow group-hover:shadow-cyan-500/20 transition-all">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-1.5">
                    <span className="font-medium text-xs text-slate-200 group-hover:text-cyan-300">
                      {app.name}
                    </span>
                    {app.badge && (
                      <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/50">
                        {app.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-400 truncate">{app.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Start Menu Footer */}
        <div className="p-3 bg-slate-950 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Nagarro • Dehradun</span>
          </div>
          <button
            onClick={() => {
              toggleStartMenu(false);
              openWindow("terminal");
            }}
            className="flex items-center space-x-1 text-cyan-400 hover:underline"
          >
            <Sparkles className="w-3 h-3" />
            <span>Open AI Terminal</span>
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
