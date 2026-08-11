"use client";

import React, { useState, useEffect } from "react";
import { Terminal, Wifi, ShieldCheck, Sparkles, Monitor } from "lucide-react";
import { useWindowManager, AppId } from "@/store/useWindowManager";

export function TopBar() {
  const { activeAppId, windows, openWindow, setWallpaper, activeWallpaper } = useWindowManager();
  const [timeStr, setTimeStr] = useState<string>("");
  const [dateStr, setDateStr] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
      setDateStr(
        now.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const activeWin = activeAppId ? windows[activeAppId] : null;

  return (
    <div className="h-8 bg-slate-950/90 border-b border-slate-800/80 backdrop-blur-md px-3 flex items-center justify-between text-xs text-slate-300 z-50 select-none">
      {/* Left: Brand & Focused App */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-1.5 font-bold tracking-wider text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/50">
          <Monitor className="w-3.5 h-3.5" />
          <span>AtishayOS</span>
          <span className="text-[10px] text-cyan-500 font-mono">v2.4</span>
        </div>

        {activeWin && (
          <div className="flex items-center space-x-1.5 text-slate-400 border-l border-slate-800 pl-3">
            <span className="text-slate-200 font-medium">{activeWin.title}</span>
          </div>
        )}
      </div>

      {/* Right: AI Shortcut, Wallpaper preset toggle, System Stats, Clock */}
      <div className="flex items-center space-x-3 font-mono text-[11px]">
        <button
          onClick={() => openWindow("terminal")}
          className="flex items-center space-x-1 text-emerald-400 bg-emerald-950/30 hover:bg-emerald-900/40 px-2 py-0.5 rounded border border-emerald-800/50 transition-colors"
        >
          <Sparkles className="w-3 h-3 text-emerald-400 animate-pulse" />
          <span>Ask AI</span>
        </button>

        <div className="hidden md:flex items-center space-x-1 text-slate-400 border-l border-slate-800 pl-3">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-[10px] text-emerald-400">System Ready</span>
        </div>

        <div className="hidden sm:flex items-center space-x-1 text-slate-400">
          <Wifi className="w-3.5 h-3.5 text-cyan-400" />
        </div>

        <div className="flex items-center space-x-1.5 border-l border-slate-800 pl-3 text-slate-200 font-mono">
          <span>{dateStr}</span>
          <span className="text-cyan-400 font-semibold">{timeStr}</span>
        </div>
      </div>
    </div>
  );
}
