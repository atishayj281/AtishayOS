"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal, Send, Trash2, Bot, User, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const starterPrompts = [
  "Tell me about Atishay's AI & LLM experience",
  "What are AEGIS and Glasswork?",
  "Summarize his Nagarro career & promotions",
  "What is his notice period & tech stack?",
];

// ── Lightweight markdown renderer (no external deps) ──────────────────────────
function renderMarkdown(text: string): React.ReactNode[] {
  const lines = text.split("\n");
  const nodes: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Blank line → spacing
    if (line.trim() === "") {
      nodes.push(<div key={i} className="h-2" />);
      i++;
      continue;
    }

    // Horizontal rule ────
    if (/^[-─]{3,}$/.test(line.trim())) {
      nodes.push(<hr key={i} className="border-slate-700 my-2" />);
      i++;
      continue;
    }

    // Heading ## or ###
    if (line.startsWith("### ")) {
      nodes.push(
        <p key={i} className="text-cyan-300 font-bold text-[11px] mt-2 mb-0.5 font-mono tracking-wide uppercase">
          {inlineFormat(line.slice(4))}
        </p>
      );
      i++;
      continue;
    }
    if (line.startsWith("## ")) {
      nodes.push(
        <p key={i} className="text-cyan-400 font-bold text-xs mt-3 mb-1 font-mono tracking-wide">
          {inlineFormat(line.slice(3))}
        </p>
      );
      i++;
      continue;
    }

    // Bullet list — collect consecutive bullet lines
    if (line.match(/^[-*•]\s/)) {
      const items: string[] = [];
      while (i < lines.length && lines[i].match(/^[-*•]\s/)) {
        items.push(lines[i].replace(/^[-*•]\s/, ""));
        i++;
      }
      nodes.push(
        <ul key={`ul-${i}`} className="space-y-1 my-1 pl-1">
          {items.map((item, j) => (
            <li key={j} className="flex items-start gap-2 text-slate-200">
              <span className="text-cyan-400 mt-0.5 flex-shrink-0 text-[10px]">▸</span>
              <span>{inlineFormat(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Italic disclaimer line (starts and ends with *)
    if (line.startsWith("*(") && line.endsWith(")*")) {
      nodes.push(
        <p key={i} className="text-slate-400 italic text-[10px] border-l-2 border-slate-600 pl-2 py-0.5 my-1">
          {line.slice(2, -2)}
        </p>
      );
      i++;
      continue;
    }

    // Regular paragraph
    nodes.push(
      <p key={i} className="text-slate-200 leading-relaxed">
        {inlineFormat(line)}
      </p>
    );
    i++;
  }

  return nodes;
}

/** Handles **bold**, *italic*, and `code` within a line */
function inlineFormat(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  // Pattern: **bold**, *italic*, `code`
  const regex = /(\*\*(.+?)\*\*|\*(.+?)\*|`(.+?)`)/g;
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) {
      parts.push(text.slice(last, match.index));
    }
    if (match[2]) {
      parts.push(
        <strong key={match.index} className="text-cyan-300 font-semibold">
          {match[2]}
        </strong>
      );
    } else if (match[3]) {
      parts.push(
        <em key={match.index} className="text-slate-300 italic">
          {match[3]}
        </em>
      );
    } else if (match[4]) {
      parts.push(
        <code key={match.index} className="bg-slate-800 text-emerald-300 rounded px-1 py-0.5 text-[10px] font-mono">
          {match[4]}
        </code>
      );
    }
    last = match.index + match[0].length;
  }

  if (last < text.length) {
    parts.push(text.slice(last));
  }

  return parts.length === 1 ? parts[0] : <>{parts}</>;
}

// ── Typing cursor ─────────────────────────────────────────────────────────────
function TypingCursor() {
  return (
    <span className="inline-block w-[2px] h-[13px] bg-cyan-400 ml-0.5 align-middle animate-[blink_0.8s_step-end_infinite]" />
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export function TerminalApp() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      role: "assistant",
      content:
        "Welcome to **Ask Atishay (AI Assistant)**!\nI am grounded in Atishay's resume data. Ask me anything about his production LLM pipelines, Nagarro experience, or engineering projects.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isGenerating]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input.trim();
    if (!query || isGenerating) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setIsGenerating(true);

    const assistantMsgId = (Date.now() + 1).toString();
    setStreamingId(assistantMsgId);
    setMessages((prev) => [...prev, { id: assistantMsgId, role: "assistant", content: "" }]);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to connect to AI assistant service");
      }

      if (!response.body) return;

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let accumulatedText = "";

      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        if (value) {
          const chunkText = decoder.decode(value, { stream: true });
          accumulatedText += chunkText;
          setMessages((prev) =>
            prev.map((msg) => (msg.id === assistantMsgId ? { ...msg, content: accumulatedText } : msg))
          );
        }
      }
    } catch (err: any) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId
            ? {
                ...msg,
                content: "⚠️ Error connecting to AI assistant backend. Please try again.",
              }
            : msg
        )
      );
    } finally {
      setIsGenerating(false);
      setStreamingId(null);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "init",
        role: "assistant",
        content:
          "Chat cleared. Ask me anything about Atishay Jain's resume, LLM engineering work, or projects!",
      },
    ]);
  };

  return (
    <div className="h-full flex flex-col text-xs select-text">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
        <div className="flex items-center space-x-2 text-cyan-400">
          <Terminal className="w-4 h-4" />
          <span className="font-bold font-mono tracking-wider text-[11px]">ASK ATISHAY — AI ASSISTANT</span>
        </div>
        <button
          onClick={handleClearChat}
          className="p-1 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-900 transition-colors"
          title="Clear Chat History"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Suggested Prompts */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {starterPrompts.map((prompt, idx) => (
          <button
            key={idx}
            disabled={isGenerating}
            onClick={() => handleSendMessage(prompt)}
            className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-950/40 text-[11px] font-sans transition-all text-left truncate max-w-full disabled:opacity-50"
          >
            💡 {prompt}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-slate-950/90 border border-slate-800 rounded-xl p-3.5 space-y-3 mb-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex gap-3 p-3 rounded-xl border transition-all",
              msg.role === "user"
                ? "bg-slate-900/90 border-cyan-500/25 ml-6"
                : "bg-slate-900/40 border-slate-800/80 mr-2"
            )}
          >
            {/* Avatar */}
            <div
              className={cn(
                "w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5",
                msg.role === "user"
                  ? "bg-cyan-950 border border-cyan-800 text-cyan-400"
                  : "bg-emerald-950 border border-emerald-800 text-emerald-400"
              )}
            >
              {msg.role === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-mono font-bold mb-1.5 tracking-wide">
                {msg.role === "user" ? (
                  <span className="text-cyan-500">YOU</span>
                ) : (
                  <span className="text-emerald-500">ATISHAY AI</span>
                )}
              </div>

              {msg.role === "user" ? (
                <p className="text-cyan-100 font-sans leading-relaxed">{msg.content}</p>
              ) : (
                <div className="font-sans space-y-0.5 text-[12px] leading-relaxed">
                  {msg.content === "" && isGenerating ? (
                    <span className="text-slate-500 italic text-[11px]">Thinking…</span>
                  ) : (
                    <>
                      {renderMarkdown(msg.content)}
                      {streamingId === msg.id && isGenerating && <TypingCursor />}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Global generating indicator (only shows between turns, not inside bubble) */}
        {isGenerating && streamingId === null && (
          <div className="flex items-center gap-2 text-cyan-400 text-[11px] px-1">
            <RefreshCw className="w-3 h-3 animate-spin" />
            <span className="font-mono">Generating response…</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex items-center gap-2"
      >
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Ask about Atishay's experience, projects, or skills…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isGenerating}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 transition-colors font-sans disabled:opacity-60"
          />
        </div>
        <button
          type="submit"
          disabled={!input.trim() || isGenerating}
          className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Send</span>
        </button>
      </form>

      {/* Blink keyframe (injected once) */}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
