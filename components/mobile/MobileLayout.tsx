"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  Wifi,
  Battery,
  Signal,
  Sparkles,
  Home,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── App Registry ───────────────────────────────────────────────────────────────

interface MobileApp {
  id: AppId;
  name: string;
  icon: React.ElementType;
  badge?: string;
  color: string;        // icon glow / accent color
  bgColor: string;      // icon background gradient
}

const mobileApps: MobileApp[] = [
  {
    id: "terminal",
    name: "Ask AI",
    icon: Terminal,
    badge: "AI",
    color: "text-cyan-400",
    bgColor: "from-cyan-600 to-cyan-400",
  },
  {
    id: "about",
    name: "About Me",
    icon: User,
    color: "text-violet-400",
    bgColor: "from-violet-600 to-violet-400",
  },
  {
    id: "experience",
    name: "Experience",
    icon: Briefcase,
    color: "text-amber-400",
    bgColor: "from-amber-600 to-amber-400",
  },
  {
    id: "projects",
    name: "Projects",
    icon: FolderGit2,
    color: "text-emerald-400",
    bgColor: "from-emerald-600 to-emerald-400",
  },
  {
    id: "skills",
    name: "Skills",
    icon: Cpu,
    color: "text-sky-400",
    bgColor: "from-sky-600 to-sky-400",
  },
  {
    id: "achievements",
    name: "Awards",
    icon: Trophy,
    color: "text-yellow-400",
    bgColor: "from-yellow-600 to-yellow-400",
  },
  {
    id: "contact",
    name: "Contact",
    icon: Mail,
    color: "text-rose-400",
    bgColor: "from-rose-600 to-rose-400",
  },
  {
    id: "resume",
    name: "Resume",
    icon: FileText,
    badge: "PDF",
    color: "text-slate-300",
    bgColor: "from-slate-500 to-slate-400",
  },
];

// Dock shows 4 quick-access apps
const dockApps: AppId[] = ["terminal", "about", "contact", "resume"];

// ── App content renderer ───────────────────────────────────────────────────────

function renderAppContent(id: AppId, onOpenApp?: (id: AppId) => void) {
  switch (id) {
    case "about":        return <AboutApp onOpenApp={onOpenApp} />;
    case "experience":   return <ExperienceApp />;
    case "projects":     return <ProjectsApp />;
    case "skills":       return <SkillsApp />;
    case "terminal":     return <TerminalApp />;
    case "achievements": return <AchievementsApp />;
    case "contact":      return <ContactApp />;
    case "resume":       return <ResumeApp />;
    default:             return null;
  }
}

// ── Live Clock ─────────────────────────────────────────────────────────────────

function useLiveClock() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function formatTime(d: Date) {
  return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
}
function formatDate(d: Date) {
  return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
}

// ── Status Bar ─────────────────────────────────────────────────────────────────

function StatusBar({ light = false }: { light?: boolean }) {
  const now = useLiveClock();
  const textCls = light ? "text-white" : "text-slate-300";

  return (
    <div className={cn("flex items-center justify-between px-5 pt-2 pb-1 text-[11px] font-semibold select-none", textCls)}>
      <span>{formatTime(now)}</span>
      <div className="flex items-center gap-1.5">
        <Signal className="w-3.5 h-3.5" />
        <Wifi className="w-3.5 h-3.5" />
        <Battery className="w-4 h-4" />
      </div>
    </div>
  );
}

// ── Home Screen ────────────────────────────────────────────────────────────────

function HomeScreen({ onOpenApp }: { onOpenApp: (id: AppId) => void }) {
  const now = useLiveClock();

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#070b12] relative overflow-hidden">
      {/* Wallpaper layers */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(circle at 50% 20%, rgba(14,165,233,0.18) 0%, rgba(7,11,18,0) 65%)" }}
      />
      {/* Ambient orbs */}
      <div className="absolute top-24 right-8 w-40 h-40 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-48 left-4 w-32 h-32 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" />

      {/* Status bar */}
      <StatusBar light />

      {/* Clock Widget */}
      <div className="flex flex-col items-center pt-6 pb-8 select-none">
        <div className="text-6xl font-thin text-white tracking-tight leading-none">
          {formatTime(now)}
        </div>
        <div className="text-sm text-slate-400 mt-2 font-medium">{formatDate(now)}</div>
        {/* Profile pill */}
        <div className="mt-5 flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-400 flex items-center justify-center text-sm font-bold text-slate-950">
            AJ
          </div>
          <div>
            <div className="text-[13px] font-semibold text-slate-100 leading-tight">{resumeData.personalInfo.name}</div>
            <div className="text-[10px] text-cyan-400 font-mono">{resumeData.personalInfo.title}</div>
          </div>
          <div className="ml-1 flex items-center gap-1 px-2 py-0.5 bg-emerald-500/20 rounded-full border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[9px] text-emerald-400 font-mono font-bold">OPEN TO WORK</span>
          </div>
        </div>
      </div>

      {/* App Grid */}
      <div className="flex-1 px-6">
        <div className="grid grid-cols-4 gap-4">
          {mobileApps.map((app) => (
            <AppIcon key={app.id} app={app} onPress={() => onOpenApp(app.id)} />
          ))}
        </div>
      </div>

      {/* Bottom Dock */}
      <div className="sticky bottom-0 pb-safe px-6 pb-8 pt-4">
        <div className="flex items-center justify-around px-4 py-3 rounded-3xl bg-white/8 border border-white/10 backdrop-blur-xl shadow-2xl">
          {dockApps.map((id) => {
            const app = mobileApps.find((a) => a.id === id)!;
            const Icon = app.icon;
            return (
              <button
                key={id}
                onClick={() => onOpenApp(id)}
                className="flex flex-col items-center gap-1 group"
              >
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform active:scale-90",
                  `bg-gradient-to-br ${app.bgColor}`
                )}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <span className="text-[9px] text-slate-400 font-medium">{app.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── App Icon (on home screen grid) ────────────────────────────────────────────

function AppIcon({ app, onPress }: { app: MobileApp; onPress: () => void }) {
  const Icon = app.icon;
  return (
    <button
      onClick={onPress}
      className="flex flex-col items-center gap-1.5 group active:scale-90 transition-transform"
    >
      <div className="relative">
        <div className={cn(
          "w-16 h-16 rounded-[20px] flex items-center justify-center shadow-lg",
          `bg-gradient-to-br ${app.bgColor}`
        )}>
          <Icon className="w-8 h-8 text-white" />
        </div>
        {app.badge && (
          <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-bold text-[8px] px-1.5 py-px rounded-full border border-slate-950 leading-tight">
            {app.badge}
          </span>
        )}
      </div>
      <span className="text-[11px] text-slate-200 text-center leading-tight font-medium drop-shadow-sm">
        {app.name}
      </span>
    </button>
  );
}

// ── App View (full-screen app overlay) ────────────────────────────────────────

function AppView({ appId, onClose, onOpenApp }: { appId: AppId; onClose: () => void; onOpenApp: (id: AppId) => void }) {
  const app = mobileApps.find((a) => a.id === appId)!;
  const Icon = app?.icon ?? FileText;

  return (
    <motion.div
      key={appId}
      initial={{ y: "100%", opacity: 0.6 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: "100%", opacity: 0.6 }}
      transition={{ type: "spring", stiffness: 320, damping: 32, mass: 0.9 }}
      className="fixed inset-0 z-50 flex flex-col bg-[#070b12]"
    >
      {/* App Top Nav Bar */}
      <div className="flex-shrink-0">
        <StatusBar />
        <div className={cn(
          "flex items-center justify-between px-4 py-3 border-b border-slate-800",
          "bg-slate-950/80 backdrop-blur-md"
        )}>
          <button
            onClick={onClose}
            className="flex items-center gap-1 text-cyan-400 text-sm font-semibold active:opacity-60 transition-opacity"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-xs">Home</span>
          </button>

          <div className="flex items-center gap-2">
            <div className={cn(
              "w-6 h-6 rounded-lg flex items-center justify-center",
              `bg-gradient-to-br ${app?.bgColor}`
            )}>
              <Icon className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-100">{app?.name}</span>
          </div>

          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center active:opacity-60 transition-opacity"
          >
            <X className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>
      </div>

      {/* App Content — scrollable or flex for terminal */}
      <div className={cn("flex-1 p-4 select-text", appId === "terminal" ? "flex flex-col min-h-0 overflow-hidden" : "overflow-y-auto overscroll-contain")}>
        {renderAppContent(appId, onOpenApp)}
      </div>

      {/* Home indicator bar */}
      <div className="flex-shrink-0 flex justify-center pb-2 pt-1 bg-slate-950/50">
        <button
          onClick={onClose}
          className="w-32 h-1 rounded-full bg-slate-600 active:bg-slate-400 transition-colors"
        />
      </div>
    </motion.div>
  );
}

// ── Root Mobile Layout ─────────────────────────────────────────────────────────

export function MobileLayout() {
  const [activeApp, setActiveApp] = useState<AppId | null>(null);

  const openApp = useCallback((id: AppId) => setActiveApp(id), []);
  const closeApp = useCallback(() => setActiveApp(null), []);

  // Handle hardware back button (Android)
  useEffect(() => {
    const onPopState = () => {
      if (activeApp) {
        closeApp();
      }
    };
    if (activeApp) {
      window.history.pushState({ app: activeApp }, "");
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [activeApp, closeApp]);

  return (
    <div className="min-h-screen w-full bg-[#070b12] font-sans">
      <HomeScreen onOpenApp={openApp} />
      <AnimatePresence mode="wait">
        {activeApp && (
          <AppView key={activeApp} appId={activeApp} onClose={closeApp} onOpenApp={openApp} />
        )}
      </AnimatePresence>
    </div>
  );
}
