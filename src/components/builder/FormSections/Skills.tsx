"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skill } from "@/types/cv";
import { Plus, X, Sparkles } from "lucide-react";

interface SkillsProps {
  data: Skill[];
  onAdd: (name: string) => void;
  onRemove: (id: string) => void;
  onAIGenerate?: () => void;
  isGenerating?: boolean;
}

export function Skills({ data, onAdd, onRemove, onAIGenerate, isGenerating }: SkillsProps) {
  const [newSkill, setNewSkill] = useState("");

  const handleAdd = () => {
    if (newSkill.trim()) {
      onAdd(newSkill.trim());
      setNewSkill("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {data.map((skill) => (
          <span
            key={skill.id}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-primary/10 text-primary text-sm"
          >
            {skill.name}
            <button
              onClick={() => onRemove(skill.id)}
              className="hover:text-white transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <Input
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a skill..."
          className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
        />
        <Button
          variant="outline"
          size="icon"
          onClick={handleAdd}
          className="border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
        >
          <Plus className="w-4 h-4" />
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
          {isGenerating ? "Generating..." : "Suggest Skills with AI"}
        </Button>
      )}
    </div>
  );
}