"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Shield, Sparkles, CheckCircle2 } from "lucide-react";

interface BootScreenProps {
  onComplete: () => void;
}

const bootLogs = [
  "ATISHAYOS (v2.4.0-release) x86_64",
  "Initializing Kernel Subsystems...",
  "Loading Resume Module [content/resume.ts] ... [ OK ]",
  "Mounting Vector Search Engine & RAG Pipeline ... [ OK ]",
  "Connecting to Nagarro Production Experience Database ... [ OK ]",
  "Initializing Aegis Pipeline Studio Visual Canvas ... [ OK ]",
  "Loading Ollama & LoRA Fine-Tuned Models ... [ OK ]",
  "Starting AI Terminal Assistant Service ... [ OK ]",
  "Boot sequence completed successfully. Welcome to AtishayOS!",
];

export function BootScreen({ onComplete }: BootScreenProps) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Check prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onComplete();
      return;
    }

    const interval = setInterval(() => {
      setCurrentLineIndex((prev) => {
        if (prev < bootLogs.length - 1) {
          const next = prev + 1;
          setProgress(Math.round(((next + 1) / bootLogs.length) * 100));
          return next;
        } else {
          clearInterval(interval);
          setTimeout(onComplete, 600);
          return prev;
        }
      });
    }, 220);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-[#070b12] z-[100] flex flex-col items-center justify-center p-6 font-mono select-none"
    >
      {/* Background scanline effect */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="w-full max-w-xl bg-slate-950/90 border border-cyan-900/60 rounded-2xl p-6 shadow-2xl glass-panel relative z-10 space-y-6">
        {/* Boot Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400 shadow-glow">
              <Terminal className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-100 tracking-wider">ATISHAY_OS BOOT LOADER</h1>
              <p className="text-xs text-cyan-400">GenAI & LLM Engineer Portfolio</p>
            </div>
          </div>
          <button
            onClick={onComplete}
            className="px-3 py-1 text-xs rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300 transition-colors"
          >
            Skip Boot [ESC]
          </button>
        </div>

        {/* Terminal Logs */}
        <div className="h-44 overflow-y-auto space-y-1.5 text-xs text-slate-300 font-mono bg-slate-900/80 p-3.5 rounded-xl border border-slate-800/80">
          {bootLogs.slice(0, currentLineIndex + 1).map((log, idx) => (
            <div key={idx} className="flex items-start space-x-2">
              <span className="text-cyan-500 font-bold">&gt;</span>
              <span
                className={
                  idx === currentLineIndex
                    ? "text-cyan-300 font-semibold"
                    : log.includes("OK")
                    ? "text-slate-300"
                    : "text-slate-400"
                }
              >
                {log}
              </span>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-400">
            <span>Booting System Kernel...</span>
            <span className="text-cyan-400 font-bold">{progress}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 shadow-glow"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>
        </div>

        {/* Footer info */}
        <div className="text-[11px] text-slate-500 text-center flex items-center justify-center space-x-2">
          <Shield className="w-3.5 h-3.5 text-emerald-400" />
          <span>Atishay Jain • GenAI & LLM Architecture</span>
        </div>
      </div>
    </motion.div>
  );
}
