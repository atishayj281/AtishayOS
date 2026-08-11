"use client";

import React from "react";
import { User, Briefcase, FolderGit2, Cpu, Terminal, Trophy, Mail, FileText, Sparkles } from "lucide-react";
import { useWindowManager, AppId } from "@/store/useWindowManager";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  User,
  Briefcase,
  FolderGit2,
  Cpu,
  Terminal,
  Trophy,
  Mail,
  FileText,
};

interface DesktopIconProps {
  id: AppId;
  badge?: string;
}

export function DesktopIcon({ id, badge }: DesktopIconProps) {
  const { windows, openWindow, focusWindow } = useWindowManager();
  const win = windows[id];

  if (!win) return null;

  const Icon = iconMap[win.iconName] || FileText;

  const handleClick = () => {
    if (!win.isOpen || win.isMinimized) {
      openWindow(id);
    } else {
      focusWindow(id);
    }
  };

  return (
    <button
      onClick={handleClick}
      onDoubleClick={handleClick}
      className="group w-24 p-2 flex flex-col items-center justify-center rounded-xl transition-all duration-200 hover:bg-cyan-500/10 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
    >
      <div className="relative w-14 h-14 rounded-2xl bg-slate-900/80 border border-slate-700/60 p-3 flex items-center justify-center text-cyan-400 group-hover:scale-105 group-hover:border-cyan-400/60 group-hover:shadow-glow group-hover:shadow-cyan-500/30 transition-all duration-200 glass-panel">
        <Icon className="w-7 h-7" />
        {badge && (
          <span className="absolute -top-1 -right-1 bg-gradient-to-r from-cyan-500 to-emerald-500 text-[9px] font-bold text-slate-950 px-1.5 py-0.5 rounded-full shadow-md animate-pulse">
            {badge}
          </span>
        )}
        {win.isOpen && !win.isMinimized && (
          <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-glow" />
        )}
      </div>

      <span className="mt-2 text-xs font-medium text-slate-200 text-center leading-tight tracking-wide drop-shadow-md group-hover:text-cyan-300 transition-colors line-clamp-2">
        {win.title.replace(".app", "").replace(".pdf", "")}
      </span>
    </button>
  );
}
