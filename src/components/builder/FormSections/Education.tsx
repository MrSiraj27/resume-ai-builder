"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Education as EducationType } from "@/types/cv";
import { Plus, Trash2 } from "lucide-react";

interface EducationProps {
  data: EducationType[];
  onAdd: () => void;
  onUpdate: (id: string, field: string, value: string | boolean) => void;
  onRemove: (id: string) => void;
}

export function Education({ data, onAdd, onUpdate, onRemove }: EducationProps) {
  return (
    <div className="space-y-4">
      {data.map((edu, index) => (
        <div
          key={edu.id}
          className="border border-dashed border-slate-700 rounded-xl p-4 space-y-4 bg-zinc-900/30"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-medium text-slate-500">Education {index + 1}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-slate-500 hover:text-red-400 hover:bg-red-400/10"
              onClick={() => onRemove(edu.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-400">Institution</label>
            <Input
              value={edu.institution}
              onChange={(e) => onUpdate(edu.id, "institution", e.target.value)}
              placeholder="Stanford University"
              className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">Degree</label>
              <Input
                value={edu.degree}
                onChange={(e) => onUpdate(edu.id, "degree", e.target.value)}
                placeholder="Bachelor of Science"
                className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">Field of Study</label>
              <Input
                value={edu.fieldOfStudy}
                onChange={(e) => onUpdate(edu.id, "fieldOfStudy", e.target.value)}
                placeholder="Computer Science"
                className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">Start Date</label>
              <Input
                value={edu.startDate}
                onChange={(e) => onUpdate(edu.id, "startDate", e.target.value)}
                placeholder="Sep 2016"
                className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">End Date</label>
              <Input
                value={edu.endDate}
                onChange={(e) => onUpdate(edu.id, "endDate", e.target.value)}
                placeholder="Jun 2020"
                disabled={edu.current}
                className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary disabled:opacity-50"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id={`edu-current-${edu.id}`}
              checked={edu.current}
              onChange={(e) => onUpdate(edu.id, "current", e.target.checked)}
              className="rounded border-slate-700 bg-zinc-950 text-primary focus:ring-primary"
            />
            <label htmlFor={`edu-current-${edu.id}`} className="text-xs text-slate-400">
              Currently studying here
            </label>
          </div>
        </div>
      ))}
      <Button
        variant="outline"
        className="w-full gap-2 border-dashed border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
        onClick={onAdd}
      >
        <Plus className="w-4 h-4" />
        Add Education
      </Button>
    </div>
  );
}