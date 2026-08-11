"use client";

import React, { useState } from "react";
import { DesktopIcon } from "./DesktopIcon";
import { AppId, useWindowManager } from "@/store/useWindowManager";
import { Sparkles, RefreshCw, Palette, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface DesktopProps {
  children: React.ReactNode;
}

const wallpapers: Record<string, string> = {
  cyberpunk: "bg-radial-gradient bg-grid-pattern",
  nebula: "bg-gradient-to-tr from-slate-950 via-purple-950/40 to-slate-950",
  cosmic: "bg-gradient-to-b from-slate-950 via-cyan-950/30 to-slate-950",
  minimal: "bg-slate-950",
};

export function Desktop({ children }: DesktopProps) {
  const { toggleStartMenu, openWindow, activeWallpaper, setWallpaper } = useWindowManager();

  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const closeContextMenu = () => {
    setContextMenu(null);
  };

  const desktopApps: { id: AppId; badge?: string }[] = [
    { id: "about" },
    { id: "experience" },
    { id: "projects" },
    { id: "skills" },
    { id: "terminal", badge: "AI" },
    { id: "achievements" },
    { id: "contact" },
    { id: "resume", badge: "PDF" },
  ];

  return (
    <div
      onClick={() => {
        closeContextMenu();
        toggleStartMenu(false);
      }}
      onContextMenu={handleContextMenu}
      className={cn(
        "relative w-full h-[calc(100vh-32px-48px)] overflow-hidden transition-all duration-500",
        wallpapers[activeWallpaper] || wallpapers.cyberpunk
      )}
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-purple-500/10 blur-[120px] pointer-events-none" />

      {/* Desktop Grid Icons */}
      <div className="p-6 grid grid-flow-col grid-rows-4 sm:grid-rows-5 gap-4 auto-cols-max z-10 relative">
        {desktopApps.map((app) => (
          <DesktopIcon key={app.id} id={app.id} badge={app.badge} />
        ))}
      </div>

      {/* Render Open App Windows */}
      {children}

      {/* Right-click Context Menu */}
      {contextMenu && (
        <div
          style={{ top: `${contextMenu.y - 32}px`, left: `${contextMenu.x}px` }}
          className="fixed w-48 bg-slate-950/90 border border-slate-700/80 rounded-xl shadow-2xl glass-panel z-50 p-1 text-xs text-slate-200"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => {
              openWindow("terminal");
              closeContextMenu();
            }}
            className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-cyan-500/10 hover:text-cyan-300 text-left text-slate-300 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Ask AI Assistant</span>
          </button>
          <button
            onClick={() => {
              openWindow("about");
              closeContextMenu();
            }}
            className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-slate-800 text-left text-slate-300 transition-colors"
          >
            <Info className="w-3.5 h-3.5 text-slate-400" />
            <span>About AtishayOS</span>
          </button>
          <div className="h-[1px] bg-slate-800 my-1" />

          {/* Wallpaper Toggle Submenu */}
          <div className="px-3 py-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center space-x-1">
            <Palette className="w-3 h-3" />
            <span>Wallpaper Theme</span>
          </div>
          <div className="grid grid-cols-2 gap-1 p-1">
            {Object.keys(wallpapers).map((wp) => (
              <button
                key={wp}
                onClick={() => {
                  setWallpaper(wp);
                  closeContextMenu();
                }}
                className={cn(
                  "px-2 py-1 rounded text-[10px] capitalize transition-colors text-center border",
                  activeWallpaper === wp
                    ? "bg-cyan-950 border-cyan-500 text-cyan-300"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                )}
              >
                {wp}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
