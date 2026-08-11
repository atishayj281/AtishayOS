"use client";

import React, { useState } from "react";
import { AppId } from "@/store/useWindowManager";
import { resumeData } from "@/content/resume";
import { AboutApp } from "../apps/AboutApp";
import { ExperienceApp } from "../apps/ExperienceApp";
import { ProjectsApp } from "../apps/ProjectsApp";
import { SkillsApp } from "../apps/SkillsApp";
import { TerminalApp } from "../apps/TerminalApp";
import { AchievementsApp } from "../apps/AchievementsApp";
import { ContactApp } from "../apps/ContactApp";
import { ResumeApp } from "../apps/ResumeApp";
import {
  User,
  Briefcase,
  FolderGit2,
  Cpu,
  Terminal,
  Trophy,
  Mail,
  FileText,
  ChevronLeft,
  Sparkles,
  Home,
  Monitor,
} from "lucide-react";
import { cn } from "@/lib/utils";

const mobileApps: { id: AppId; name: string; icon: React.ElementType; badge?: string }[] = [
  { id: "terminal", name: "Ask AI Assistant", icon: Terminal, badge: "AI" },
  { id: "about", name: "About Me", icon: User },
  { id: "experience", name: "Experience", icon: Briefcase },
  { id: "projects", name: "Projects", icon: FolderGit2 },
  { id: "skills", name: "Skills & Specs", icon: Cpu },
  { id: "achievements", name: "Achievements", icon: Trophy },
  { id: "contact", name: "Contact", icon: Mail },
  { id: "resume", name: "Resume PDF", icon: FileText, badge: "PDF" },
];

export function MobileLayout() {
  const [activeMobileApp, setActiveMobileApp] = useState<AppId | null>("terminal");

  const renderAppContent = (id: AppId) => {
    switch (id) {
      case "about":
        return <AboutApp />;
      case "experience":
        return <ExperienceApp />;
      case "projects":
        return <ProjectsApp />;
      case "skills":
        return <SkillsApp />;
      case "terminal":
        return <TerminalApp />;
      case "achievements":
        return <AchievementsApp />;
      case "contact":
        return <ContactApp />;
      case "resume":
        return <ResumeApp />;
      default:
        return null;
    }
  };

  const activeAppMeta = mobileApps.find((a) => a.id === activeMobileApp);

  return (
    <div className="min-h-screen w-full bg-[#070b12] text-slate-100 flex flex-col font-sans select-none">
      {/* Mobile Top System Header */}
      <header className="h-12 bg-slate-950/90 border-b border-slate-800/80 px-4 flex items-center justify-between z-50 sticky top-0 backdrop-blur-md">
        <div className="flex items-center space-x-2">
          {activeMobileApp ? (
            <button
              onClick={() => setActiveMobileApp(null)}
              className="flex items-center space-x-1 text-cyan-400 text-xs font-mono bg-cyan-950/60 px-2 py-1 rounded-lg border border-cyan-800"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Apps</span>
            </button>
          ) : (
            <div className="flex items-center space-x-1.5 font-bold text-xs text-cyan-400">
              <Monitor className="w-4 h-4" />
              <span>AtishayOS Mobile</span>
            </div>
          )}
        </div>

        <div className="text-xs font-mono font-bold text-slate-300">
          {activeMobileApp ? activeAppMeta?.name : "Home Screen"}
        </div>
      </header>

      {/* Main Viewport Container */}
      <div className="flex-1 p-4 overflow-y-auto pb-20">
        {activeMobileApp ? (
          <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 shadow-xl glass-panel min-h-[calc(100vh-140px)]">
            {renderAppContent(activeMobileApp)}
          </div>
        ) : (
          <div className="space-y-6">
            {/* User Profile Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/60 border border-slate-800 flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-emerald-400 p-0.5 shadow-glow flex-shrink-0">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center font-bold text-lg text-cyan-400">
                  AJ
                </div>
              </div>
              <div>
                <h1 className="text-base font-bold text-slate-100">{resumeData.personalInfo.name}</h1>
                <p className="text-xs font-mono text-cyan-400">{resumeData.personalInfo.title}</p>
                <p className="text-[11px] text-slate-400 font-mono mt-0.5">Nagarro • Dehradun, India</p>
              </div>
            </div>

            {/* Mobile App Grid */}
            <div className="grid grid-cols-2 gap-3">
              {mobileApps.map((app) => {
                const Icon = app.icon;
                return (
                  <button
                    key={app.id}
                    onClick={() => setActiveMobileApp(app.id)}
                    className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800/80 hover:border-cyan-500/50 flex flex-col items-center justify-center space-y-2 group transition-all text-center glass-panel"
                  >
                    <div className="relative p-3 rounded-2xl bg-slate-950 border border-slate-800 text-cyan-400 group-hover:border-cyan-400 group-hover:shadow-glow transition-all">
                      <Icon className="w-6 h-6" />
                      {app.badge && (
                        <span className="absolute -top-1 -right-1 bg-cyan-500 text-slate-950 font-bold text-[9px] px-1.5 py-0.2 rounded-full">
                          {app.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-medium text-slate-200 group-hover:text-cyan-300">
                      {app.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Bottom Launcher Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-14 bg-slate-950/95 border-t border-slate-800/80 px-6 flex items-center justify-around z-50 backdrop-blur-md">
        <button
          onClick={() => setActiveMobileApp(null)}
          className={cn(
            "flex flex-col items-center text-[10px] font-mono transition-colors",
            activeMobileApp === null ? "text-cyan-400 font-bold" : "text-slate-400"
          )}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span>Home</span>
        </button>

        <button
          onClick={() => setActiveMobileApp("terminal")}
          className={cn(
            "flex flex-col items-center text-[10px] font-mono transition-colors",
            activeMobileApp === "terminal" ? "text-cyan-400 font-bold" : "text-slate-400"
          )}
        >
          <Sparkles className="w-5 h-5 mb-0.5 text-cyan-400 animate-pulse" />
          <span>Ask AI</span>
        </button>
      </div>
    </div>
  );
}
