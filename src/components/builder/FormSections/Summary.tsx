"use client";

import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";
import { RichTextEditor } from "@/components/ui/rich-text-editor";

interface SummaryProps {
  value: string;
  onChange: (value: string) => void;
  onAIGenerate?: () => void;
  isGenerating?: boolean;
}

export function Summary({ value, onChange, onAIGenerate, isGenerating }: SummaryProps) {
  return (
    <div className="space-y-4">
      <div className="relative">
        <RichTextEditor
          value={value}
          onChange={onChange}
          placeholder="Experienced Product Designer with 5+ years of expertise in creating user-centered digital products..."
          className="pr-12"
        />
        <Button
          size="icon"
          variant="ghost"
          className="absolute right-2 top-2 h-8 w-8 rounded-md bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"
          onClick={onAIGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
        </Button>
      </div>
      {onAIGenerate && (
        <Button
          variant="outline"
          size="sm"
          className="gap-2 border-slate-700 text-slate-300 hover:bg-slate-800"
          onClick={onAIGenerate}
          disabled={isGenerating}
        >
          <Sparkles className="w-4 h-4" />
          {isGenerating ? "Generating..." : "Generate with AI"}
        </Button>
      )}
    </div>
  );
}