"use client";

import { useState, useRef } from "react";
import { Bot, X, Send, Loader2, Sparkles } from "lucide-react";
import { generateWithAI } from "@/lib/gemini";

interface Message {
  role: "user" | "assistant";
  text: string;
}

function formatMessageText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, idx) => {
    // Remove leading asterisks or hyphens used for lists
    let cleanedLine = line.replace(/^[\*\-]\s+/, '');
    // Split by **...**
    const parts = cleanedLine.split(/(\*\*.*?\*\*)/g);
    
    return (
      <span key={idx}>
        {parts.map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i} className="font-bold text-slate-100">{part.slice(2, -2)}</strong>;
          }
          return part;
        })}
        {idx < lines.length - 1 && <br />}
      </span>
    );
  });
}

export function FloatingAIButton() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi! I'm your AI resume assistant. Ask me anything — e.g. \"How should I describe my internship?\" or \"What skills should a data analyst list?\"",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const userMsg: Message = { role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    const result = await generateWithAI(text, "general");
    const replyText = result.text ?? result.error ?? "Sorry, something went wrong. Please try again.";
    setMessages((prev) => [...prev, { role: "assistant", text: replyText }]);
    setLoading(false);
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return (
    <>
      {/* Chat Panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 bg-zinc-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-zinc-950">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-slate-100">AI Resume Assistant</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-slate-500 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-72">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`rounded-xl px-3 py-2 text-sm max-w-[90%] whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-primary text-white"
                      : "bg-slate-800 text-slate-200"
                  }`}
                >
                  {msg.role === "assistant" ? formatMessageText(msg.text) : msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-800 rounded-xl px-3 py-2">
                  <Loader2 className="w-4 h-4 animate-spin text-primary" />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="p-3 border-t border-slate-800 flex gap-2">
            <input
              className="flex-1 bg-zinc-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-primary/50"
              placeholder="Ask AI anything…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
            />
            <button
              onClick={send}
              disabled={loading || !input.trim()}
              className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary text-white hover:bg-primary/90 disabled:opacity-40 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* FAB */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 h-16 w-16 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.6)] hover:shadow-[0_0_30px_rgba(139,92,246,0.8)] hover:scale-110 transition-all z-50 flex items-center justify-center group"
        title="AI Resume Assistant"
      >
        <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
        {open ? <X className="w-7 h-7 relative z-10" /> : <Bot className="w-7 h-7 relative z-10" />}
      </button>
    </>
  );
}
