"use client";

import React from "react";
import {
  Monitor,
  User,
  Briefcase,
  FolderGit2,
  Cpu,
  Terminal,
  Trophy,
  Mail,
  FileText,
  Sparkles,
} from "lucide-react";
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

export function Taskbar() {
  const { windows, activeAppId, focusWindow, minimizeWindow, toggleStartMenu, startMenuOpen, openWindow } =
    useWindowManager();

  const openAppIds = (Object.keys(windows) as AppId[]).filter((id) => windows[id].isOpen);

  const handleAppClick = (id: AppId) => {
    const win = windows[id];
    if (activeAppId === id && !win.isMinimized) {
      // Window is focused → minimize it
      minimizeWindow(id);
    } else {
      // Window is minimized or unfocused → bring it to front
      focusWindow(id);
    }
  };

  return (
    <div className="h-12 fixed bottom-0 left-0 right-0 glass-taskbar z-50 px-3 flex items-center justify-between select-none">
      {/* Left: Start Button */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => toggleStartMenu()}
          className={cn(
            "flex items-center space-x-2 px-3 py-1.5 rounded-xl border font-semibold text-xs transition-all duration-200",
            startMenuOpen
              ? "bg-cyan-500 text-slate-950 border-cyan-400 shadow-glow shadow-cyan-500/50"
              : "bg-slate-900/90 text-cyan-400 border-slate-700/60 hover:bg-slate-800 hover:border-cyan-500/50 hover:shadow-glow hover:shadow-cyan-500/20"
          )}
        >
          <Monitor className="w-4 h-4" />
          <span>Start</span>
        </button>

        {/* Separator */}
        <div className="h-6 w-[1px] bg-slate-800 mx-1" />

        {/* Open Apps Dock */}
        <div className="flex items-center space-x-1 overflow-x-auto max-w-[calc(100vw-220px)] py-1">
          {openAppIds.map((id) => {
            const win = windows[id];
            const isFocused = activeAppId === id && !win.isMinimized;
            const Icon = iconMap[win.iconName] || FileText;

            return (
              <button
                key={id}
                onClick={() => handleAppClick(id)}
                className={cn(
                  "relative group flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all duration-150 max-w-[160px] truncate",
                  isFocused
                    ? "bg-cyan-950/60 border-cyan-500/60 text-slate-100 shadow-glow shadow-cyan-500/20"
                    : win.isMinimized
                    ? "bg-slate-900/40 border-slate-800/80 text-slate-500 hover:bg-slate-900 hover:text-slate-300"
                    : "bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-slate-100"
                )}
                title={win.title}
              >
                <Icon
                  className={cn(
                    "w-4 h-4 flex-shrink-0 transition-colors",
                    isFocused ? "text-cyan-400" : "text-slate-400 group-hover:text-cyan-300"
                  )}
                />
                <span className="truncate">{win.title.replace(".app", "").replace(".pdf", "")}</span>
                {/* Active Indicator Bar */}
                <span
                  className={cn(
                    "absolute bottom-0 left-2 right-2 h-0.5 rounded-full transition-all duration-200",
                    isFocused
                      ? "bg-cyan-400 shadow-glow shadow-cyan-400"
                      : win.isMinimized
                      ? "bg-slate-600 opacity-50"
                      : "bg-slate-500"
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Quick Terminal Launcher Button */}
      <div className="flex items-center space-x-2 font-mono text-xs">
        <button
          onClick={() => openWindow("terminal")}
          className="flex items-center space-x-1.5 px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-cyan-400 hover:shadow-glow transition-all"
          title="Open AI Assistant"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="hidden sm:inline text-[11px]">AI Terminal</span>
        </button>
      </div>
    </div>
  );
}
