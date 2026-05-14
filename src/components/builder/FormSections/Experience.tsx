"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RichTextEditor } from "@/components/ui/rich-text-editor";

import { Experience as ExperienceType } from "@/types/cv";
import { Plus, Trash2, Sparkles, Loader2 } from "lucide-react";

interface ExperienceProps {
  data: ExperienceType[];
  onAdd: () => void;
  onUpdate: (id: string, field: string, value: string | boolean) => void;
  onRemove: (id: string) => void;
  onAIGenerate?: (id: string) => void;
  generatingId?: string | null;
}

export function Experience({
  data,
  onAdd,
  onUpdate,
  onRemove,
  onAIGenerate,
  generatingId,
}: ExperienceProps) {
  return (
    <div className="space-y-4">
      {data.map((exp, index) => (
        <div
          key={exp.id}
          className="border border-dashed border-slate-700 rounded-xl p-4 space-y-4 bg-zinc-900/30"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-medium text-slate-500">Experience {index + 1}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-slate-500 hover:text-red-400 hover:bg-red-400/10"
              onClick={() => onRemove(exp.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">Company</label>
              <Input
                value={exp.company}
                onChange={(e) => onUpdate(exp.id, "company", e.target.value)}
                placeholder="Google"
                className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">Job Title</label>
              <Input
                value={exp.jobTitle}
                onChange={(e) => onUpdate(exp.id, "jobTitle", e.target.value)}
                placeholder="Senior Product Designer"
                className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">Start Date</label>
              <Input
                value={exp.startDate}
                onChange={(e) => onUpdate(exp.id, "startDate", e.target.value)}
                placeholder="Jan 2020"
                className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">End Date</label>
              <Input
                value={exp.endDate}
                onChange={(e) => onUpdate(exp.id, "endDate", e.target.value)}
                placeholder="Present"
                disabled={exp.current}
                className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary disabled:opacity-50"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id={`current-${exp.id}`}
              checked={exp.current}
              onChange={(e) => onUpdate(exp.id, "current", e.target.checked)}
              className="rounded border-slate-700 bg-zinc-950 text-primary focus:ring-primary"
            />
            <label htmlFor={`current-${exp.id}`} className="text-xs text-slate-400">
              I currently work here
            </label>
          </div>
          <div className="relative">
            <label className="text-xs font-medium text-slate-400 block mb-1.5">Description</label>
            <RichTextEditor
              value={exp.description}
              onChange={(val) => onUpdate(exp.id, "description", val)}
              placeholder="• Led the redesign of the core product experience..."
              className="pr-10"
            />
            {onAIGenerate && (
              <Button
                size="icon"
                variant="ghost"
                className="absolute right-2 top-7 h-8 w-8 rounded-md bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"
                onClick={() => onAIGenerate(exp.id)}
                disabled={generatingId === exp.id}
              >
                {generatingId === exp.id ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
              </Button>
            )}
          </div>
        </div>
      ))}
      <Button
        variant="outline"
        className="w-full gap-2 border-dashed border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
        onClick={onAdd}
      >
        <Plus className="w-4 h-4" />
        Add Experience
      </Button>
    </div>
  );
}