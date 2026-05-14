"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";

interface BuilderNavbarProps {
  onExport?: () => void;
  onSave?: () => void;
  isExporting?: boolean;
}

export function BuilderNavbar({ onExport, isExporting }: BuilderNavbarProps) {
  const [aiRemaining, setAiRemaining] = useState<number | null>(null);

  useEffect(() => {
    const fetchLimit = async () => {
      try {
        const res = await fetch("/api/gemini");
        const data = await res.json();
        if (data && typeof data.remaining === "number") {
          setAiRemaining(data.remaining);
        }
      } catch (e) {
        // ignore
      }
    };
    
    fetchLimit();
    window.addEventListener("focus", fetchLimit);
    return () => window.removeEventListener("focus", fetchLimit);
  }, []);

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-800 bg-zinc-950 px-4 z-20">
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity">
          <span className="material-symbols-outlined text-3xl">description</span>
          <h2 className="text-lg font-bold tracking-tight text-slate-100">Resumora</h2>
        </Link>
        <div className="h-6 w-px bg-slate-800 mx-2"></div>
        <div className="flex flex-col">
          <h1 className="text-sm font-medium leading-none text-slate-100">My Resume</h1>
          <p className="text-[11px] text-slate-500">Auto-saves to cloud</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        {aiRemaining !== null && (
          <div className="text-xs font-medium text-slate-400 bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-800">
            <span className="text-primary font-bold">{aiRemaining}</span> AI generations left
          </div>
        )}
        <div className="flex gap-2">
          <Button
            size="sm"
            className="gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold min-w-[120px] shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all"
            onClick={onExport}
            disabled={isExporting}
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Exporting…
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Export PDF
              </>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
