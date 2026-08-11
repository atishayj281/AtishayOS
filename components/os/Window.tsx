"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Square, Copy, User, Briefcase, FolderGit2, Cpu, Terminal, Trophy, Mail, FileText } from "lucide-react";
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

interface WindowProps {
  id: AppId;
  children: React.ReactNode;
}

export function Window({ id, children }: WindowProps) {
  const {
    windows,
    activeAppId,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
    updatePosition,
    updateSize,
  } = useWindowManager();

  const win = windows[id];
  const isFocused = activeAppId === id;
  const windowRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const [isResizing, setIsResizing] = useState<string | null>(null);
  const [resizeStart, setResizeStart] = useState({ mouseX: 0, mouseY: 0, width: 0, height: 0, posX: 0, posY: 0 });

  // Handle Dragging
  const handleTitleMouseDown = (e: React.MouseEvent) => {
    if (win.isMaximized) return;
    focusWindow(id);
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - win.position.x,
      y: e.clientY - win.position.y,
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newX = Math.max(0, Math.min(window.innerWidth - 100, e.clientX - dragOffset.x));
        const newY = Math.max(32, Math.min(window.innerHeight - 80, e.clientY - dragOffset.y));
        updatePosition(id, { x: newX, y: newY });
      } else if (isResizing) {
        const dx = e.clientX - resizeStart.mouseX;
        const dy = e.clientY - resizeStart.mouseY;

        let newWidth = resizeStart.width;
        let newHeight = resizeStart.height;
        let newX = resizeStart.posX;
        let newY = resizeStart.posY;

        if (isResizing.includes("e")) {
          newWidth = Math.max(win.minSize.width, resizeStart.width + dx);
        }
        if (isResizing.includes("s")) {
          newHeight = Math.max(win.minSize.height, resizeStart.height + dy);
        }
        if (isResizing.includes("w")) {
          const proposedWidth = resizeStart.width - dx;
          if (proposedWidth >= win.minSize.width) {
            newWidth = proposedWidth;
            newX = resizeStart.posX + dx;
          }
        }
        if (isResizing.includes("n")) {
          const proposedHeight = resizeStart.height - dy;
          if (proposedHeight >= win.minSize.height) {
            newHeight = proposedHeight;
            newY = Math.max(32, resizeStart.posY + dy);
          }
        }

        updateSize(id, { width: newWidth, height: newHeight });
        updatePosition(id, { x: newX, y: newY });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(null);
    };

    if (isDragging || isResizing) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, isResizing, dragOffset, resizeStart, win, id, updatePosition, updateSize]);

  const startResize = (direction: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    focusWindow(id);
    setIsResizing(direction);
    setResizeStart({
      mouseX: e.clientX,
      mouseY: e.clientY,
      width: win.size.width,
      height: win.size.height,
      posX: win.position.x,
      posY: win.position.y,
    });
  };

  if (!win.isOpen || win.isMinimized) return null;

  const Icon = iconMap[win.iconName] || FileText;

  const windowStyle = win.isMaximized
    ? { top: "32px", left: "0px", width: "100vw", height: "calc(100vh - 80px)" }
    : {
        top: `${win.position.y}px`,
        left: `${win.position.x}px`,
        width: `${win.size.width}px`,
        height: `${win.size.height}px`,
      };

  return (
    <AnimatePresence>
      <motion.div
        ref={windowRef}
        initial={{ scale: 0.9, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 15 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onClick={() => focusWindow(id)}
        style={{
          position: "absolute",
          ...windowStyle,
          zIndex: win.zIndex,
        }}
        className={cn(
          "flex flex-col rounded-lg overflow-hidden glass-window transition-shadow duration-200",
          isFocused
            ? "border-cyan-500/50 shadow-glow shadow-cyan-500/20 ring-1 ring-cyan-500/30"
            : "border-slate-800 opacity-95 hover:opacity-100 shadow-xl"
        )}
      >
        {/* Title bar */}
        <div
          onMouseDown={handleTitleMouseDown}
          className={cn(
            "h-10 px-3 flex items-center justify-between border-b cursor-grab active:cursor-grabbing select-none transition-colors",
            isFocused
              ? "bg-slate-900/90 border-slate-700/60 text-slate-100"
              : "bg-slate-950/80 border-slate-800 text-slate-400"
          )}
        >
          {/* App Title & Icon */}
          <div className="flex items-center space-x-2 truncate">
            <div className={cn("p-1 rounded text-xs", isFocused ? "text-cyan-400 bg-cyan-950/50" : "text-slate-400")}>
              <Icon className="w-4 h-4" />
            </div>
            <span className="text-xs font-medium tracking-wide truncate">{win.title}</span>
          </div>

          {/* Window Action Buttons (Retro Mac/Windows hybrid style) */}
          <div className="flex items-center space-x-2" onMouseDown={(e) => e.stopPropagation()}>
            <button
              onClick={(e) => { e.stopPropagation(); minimizeWindow(id); }}
              className="w-3.5 h-3.5 rounded-full bg-amber-500/80 hover:bg-amber-400 flex items-center justify-center group transition-colors"
              title="Minimize"
            >
              <Minus className="w-2 h-2 text-amber-950 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); maximizeWindow(id); }}
              className="w-3.5 h-3.5 rounded-full bg-emerald-500/80 hover:bg-emerald-400 flex items-center justify-center group transition-colors"
              title={win.isMaximized ? "Restore" : "Maximize"}
            >
              {win.isMaximized ? (
                <Copy className="w-2 h-2 text-emerald-950 opacity-0 group-hover:opacity-100 transition-opacity" />
              ) : (
                <Square className="w-2 h-2 text-emerald-950 opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); closeWindow(id); }}
              className="w-3.5 h-3.5 rounded-full bg-rose-500/80 hover:bg-rose-400 flex items-center justify-center group transition-colors"
              title="Close"
            >
              <X className="w-2 h-2 text-rose-950 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </div>

        {/* Window Content Container */}
        <div className="flex-1 overflow-auto bg-slate-950/70 p-4 text-slate-200">
          {children}
        </div>

        {/* Resize Handles (only when not maximized) */}
        {!win.isMaximized && (
          <>
            <div
              onMouseDown={(e) => startResize("n", e)}
              className="absolute top-0 left-2 right-2 h-1 cursor-ns-resize"
            />
            <div
              onMouseDown={(e) => startResize("s", e)}
              className="absolute bottom-0 left-2 right-2 h-1 cursor-ns-resize"
            />
            <div
              onMouseDown={(e) => startResize("w", e)}
              className="absolute top-2 bottom-2 left-0 w-1 cursor-ew-resize"
            />
            <div
              onMouseDown={(e) => startResize("e", e)}
              className="absolute top-2 bottom-2 right-0 w-1 cursor-ew-resize"
            />
            <div
              onMouseDown={(e) => startResize("nw", e)}
              className="absolute top-0 left-0 w-3 h-3 cursor-nwse-resize"
            />
            <div
              onMouseDown={(e) => startResize("ne", e)}
              className="absolute top-0 right-0 w-3 h-3 cursor-nesw-resize"
            />
            <div
              onMouseDown={(e) => startResize("sw", e)}
              className="absolute bottom-0 left-0 w-3 h-3 cursor-nesw-resize"
            />
            <div
              onMouseDown={(e) => startResize("se", e)}
              className="absolute bottom-0 right-0 w-3 h-3 cursor-nwse-resize"
            />
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
