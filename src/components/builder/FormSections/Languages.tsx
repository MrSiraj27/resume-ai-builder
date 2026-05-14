"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Language as LanguageType } from "@/types/cv";
import { Plus, Trash2 } from "lucide-react";

interface LanguagesProps {
  data: LanguageType[];
  onAdd: () => void;
  onUpdate: (id: string, field: string, value: string) => void;
  onRemove: (id: string) => void;
}

export function Languages({ data, onAdd, onUpdate, onRemove }: LanguagesProps) {
  const proficiencyLevels = ["Native", "Fluent", "Advanced", "Intermediate", "Basic"];

  return (
    <div className="space-y-4">
      {data.map((lang, index) => (
        <div
          key={lang.id}
          className="border border-dashed border-slate-700 rounded-xl p-4 space-y-4 bg-zinc-900/30"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-medium text-slate-500">Language {index + 1}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-slate-500 hover:text-red-400 hover:bg-red-400/10"
              onClick={() => onRemove(lang.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">Language</label>
              <Input
                value={lang.name}
                onChange={(e) => onUpdate(lang.id, "name", e.target.value)}
                placeholder="English"
                className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">Proficiency</label>
              <select
                value={lang.proficiency}
                onChange={(e) => onUpdate(lang.id, "proficiency", e.target.value)}
                className="bg-zinc-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:ring-primary focus:border-primary"
              >
                <option value="">Select proficiency</option>
                {proficiencyLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      ))}
      <Button
        variant="outline"
        className="w-full gap-2 border-dashed border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
        onClick={onAdd}
      >
        <Plus className="w-4 h-4" />
        Add Language
      </Button>
    </div>
  );
}