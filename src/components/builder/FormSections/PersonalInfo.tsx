"use client";

import { Input } from "@/components/ui/input";
import { PersonalInfo as PersonalInfoType } from "@/types/cv";

interface PersonalInfoProps {
  data: PersonalInfoType;
  onUpdate: (field: string, value: string) => void;
  onAIGenerate?: (field: string) => void;
}

export function PersonalInfo({ data, onUpdate }: PersonalInfoProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-400">First Name</label>
          <Input
            value={data.firstName}
            onChange={(e) => onUpdate("firstName", e.target.value)}
            placeholder="Jonathan"
            className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-400">Last Name</label>
          <Input
            value={data.lastName}
            onChange={(e) => onUpdate("lastName", e.target.value)}
            placeholder="Smith"
            className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400">Job Title</label>
        <Input
          value={data.jobTitle}
          onChange={(e) => onUpdate("jobTitle", e.target.value)}
          placeholder="Product Designer"
          className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400">Email</label>
        <Input
          value={data.email}
          onChange={(e) => onUpdate("email", e.target.value)}
          placeholder="jonathan.smith@email.com"
          type="email"
          className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400">Phone</label>
        <Input
          value={data.phone}
          onChange={(e) => onUpdate("phone", e.target.value)}
          placeholder="+1 (555) 123-4567"
          type="tel"
          className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400">Location</label>
        <Input
          value={data.location}
          onChange={(e) => onUpdate("location", e.target.value)}
          placeholder="San Francisco, CA"
          className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400">LinkedIn (optional)</label>
        <Input
          value={data.linkedin}
          onChange={(e) => onUpdate("linkedin", e.target.value)}
          placeholder="linkedin.com/in/jonathansmith"
          className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400">Portfolio / Website (optional)</label>
        <Input
          value={data.portfolio}
          onChange={(e) => onUpdate("portfolio", e.target.value)}
          placeholder="jonathansmith.design"
          className="bg-zinc-950 border-slate-800 text-slate-100 placeholder:text-slate-600 focus:ring-primary focus:border-primary"
        />
      </div>
    </div>
  );
}