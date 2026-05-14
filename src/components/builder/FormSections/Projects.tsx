"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Project as ProjectType } from "@/types/cv";
import { Plus, Trash2, Sparkles, Loader2 } from "lucide-react";
import { RichTextEditor } from "@/components/ui/rich-text-editor";

interface ProjectsProps {
  data: ProjectType[];
  onAdd: () => void;
  onUpdate: (id: string, field: string, value: string) => void;
  onRemove: (id: string) => void;
  onAIGenerate?: (id: string) => void;
  generatingId?: string | null;
}

export function Projects({
  data,
  onAdd,
  onUpdate,
  onRemove,
  onAIGenerate,
  generatingId,
}: ProjectsProps) {
  return (
    <div className="space-y-4">
      {data.map((project, index) => (
        <div
          key={project.id}
          className="border border-dashed border-slate-700 rounded-xl p-4 space-y-4 bg-zinc-900/30"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-medium text-slate-500">Project {index + 1}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-slate-500 hover:text-red-400 hover:bg-red-400/10"
              onClick={() => onRemove(project.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-400">Project Name</label>
            <Input
              value={project.name}
              onChange={(e) => onUpdate(project.id, "name", e.target.value)}
              placeholder="E-commerce Platform Redesign"
              className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
            />
          </div>
          <div className="relative">
            <label className="text-xs font-medium text-slate-400 block mb-1.5">Description</label>
            <RichTextEditor
              value={project.description}
              onChange={(val) => onUpdate(project.id, "description", val)}
              placeholder="Led a complete redesign of the e-commerce platform..."
              className="pr-10"
            />
            {onAIGenerate && (
              <Button
                size="icon"
                variant="ghost"
                className="absolute right-2 top-7 h-8 w-8 rounded-md bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"
                onClick={() => onAIGenerate(project.id)}
                disabled={generatingId === project.id}
              >
                {generatingId === project.id ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
              </Button>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-400">Link (optional)</label>
            <Input
              value={project.link}
              onChange={(e) => onUpdate(project.id, "link", e.target.value)}
              placeholder="github.com/jonathan/project"
              className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
            />
          </div>
        </div>
      ))}
      <Button
        variant="outline"
        className="w-full gap-2 border-dashed border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
        onClick={onAdd}
      >
        <Plus className="w-4 h-4" />
        Add Project
      </Button>
    </div>
  );
}