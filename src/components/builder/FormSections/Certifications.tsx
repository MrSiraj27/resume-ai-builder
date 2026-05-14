"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Certification as CertificationType } from "@/types/cv";
import { Plus, Trash2 } from "lucide-react";

interface CertificationsProps {
  data: CertificationType[];
  onAdd: () => void;
  onUpdate: (id: string, field: string, value: string) => void;
  onRemove: (id: string) => void;
}

export function Certifications({ data, onAdd, onUpdate, onRemove }: CertificationsProps) {
  return (
    <div className="space-y-4">
      {data.map((cert, index) => (
        <div
          key={cert.id}
          className="border border-dashed border-slate-700 rounded-xl p-4 space-y-4 bg-zinc-900/30"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-medium text-slate-500">Certification {index + 1}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-slate-500 hover:text-red-400 hover:bg-red-400/10"
              onClick={() => onRemove(cert.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-400">Certification Name</label>
            <Input
              value={cert.name}
              onChange={(e) => onUpdate(cert.id, "name", e.target.value)}
              placeholder="AWS Solutions Architect"
              className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-400">Issuing Organization</label>
            <Input
              value={cert.issuingOrganization}
              onChange={(e) => onUpdate(cert.id, "issuingOrganization", e.target.value)}
              placeholder="Amazon Web Services"
              className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-400">Date</label>
            <Input
              value={cert.date}
              onChange={(e) => onUpdate(cert.id, "date", e.target.value)}
              placeholder="Jan 2023"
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
        Add Certification
      </Button>
    </div>
  );
}