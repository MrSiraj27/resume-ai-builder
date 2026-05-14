"use client";

import Link from "next/link";
import { CVData } from "@/types/cv";
import { CVPreview } from "./CVPreview";
import { CVForm } from "./CVForm";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";

interface MobileBuilderProps {
  cvData: CVData;
  onUpdatePersonalInfo: (field: string, value: string) => void;
  onUpdateSummary: (value: string) => void;
  onAddExperience: () => void;
  onUpdateExperience: (id: string, field: string, value: string | boolean) => void;
  onRemoveExperience: (id: string) => void;
  onAddEducation: () => void;
  onUpdateEducation: (id: string, field: string, value: string | boolean) => void;
  onRemoveEducation: (id: string) => void;
  onAddSkill: (name: string) => void;
  onRemoveSkill: (id: string) => void;
  onAddProject: () => void;
  onUpdateProject: (id: string, field: string, value: string) => void;
  onRemoveProject: (id: string) => void;
  onAddCertification: () => void;
  onUpdateCertification: (id: string, field: string, value: string) => void;
  onRemoveCertification: (id: string) => void;
  onAddLanguage: () => void;
  onUpdateLanguage: (id: string, field: string, value: string) => void;
  onRemoveLanguage: (id: string) => void;
  onGenerateAISummary: (summary: string) => void;
  strength: number;
  onExport?: () => void;
}

export function MobileBuilder({
  cvData,
  onUpdatePersonalInfo,
  onUpdateSummary,
  onAddExperience,
  onUpdateExperience,
  onRemoveExperience,
  onAddEducation,
  onUpdateEducation,
  onRemoveEducation,
  onAddSkill,
  onRemoveSkill,
  onAddProject,
  onUpdateProject,
  onRemoveProject,
  onAddCertification,
  onUpdateCertification,
  onRemoveCertification,
  onAddLanguage,
  onUpdateLanguage,
  onRemoveLanguage,
  onGenerateAISummary,
  strength,
  onExport,
}: MobileBuilderProps) {
  return (
    <div className="min-h-screen w-full bg-zinc-950 flex flex-col">
      {/* Header */}
      <header className="flex h-14 shrink-0 items-center justify-between px-4 bg-zinc-950/80 backdrop-blur-md border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2 text-primary hover:opacity-90 transition-opacity">
          <FileText className="w-5 h-5" />
          <h2 className="text-base font-bold tracking-tight text-slate-100">Resumora Builder</h2>
        </Link>
        <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={onExport}>
          <Download className="w-4 h-4" />
          Download CV
        </Button>
      </header>

      {/* Tab Switcher */}
      <Tabs defaultValue="editor" className="flex-1 flex flex-col">
        <TabsList className="w-full justify-center bg-zinc-900 rounded-none border-b border-slate-800 h-12">
          <TabsTrigger
            value="editor"
            className="flex-1 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary -mb-px"
          >
            Editor
          </TabsTrigger>
          <TabsTrigger
            value="preview"
            className="flex-1 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary -mb-px"
          >
            Preview
          </TabsTrigger>
        </TabsList>

        {/* Resume Strength */}
        <div className="px-4 py-3 bg-zinc-900/50 border-b border-slate-800">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-slate-400">Resume Strength</span>
            <span className="text-xs font-medium text-slate-100">{strength}%</span>
          </div>
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${strength}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 mt-1">Add more details to reach 90%</p>
        </div>

        {/* Editor Content: full desktop form feature parity */}
        <TabsContent value="editor" className="flex-1 m-0 p-0 overflow-hidden">
          <CVForm
            cvData={cvData}
            onUpdatePersonalInfo={onUpdatePersonalInfo}
            onUpdateSummary={onUpdateSummary}
            onAddExperience={onAddExperience}
            onUpdateExperience={onUpdateExperience}
            onRemoveExperience={onRemoveExperience}
            onAddEducation={onAddEducation}
            onUpdateEducation={onUpdateEducation}
            onRemoveEducation={onRemoveEducation}
            onAddSkill={onAddSkill}
            onRemoveSkill={onRemoveSkill}
            onAddProject={onAddProject}
            onUpdateProject={onUpdateProject}
            onRemoveProject={onRemoveProject}
            onAddCertification={onAddCertification}
            onUpdateCertification={onUpdateCertification}
            onRemoveCertification={onRemoveCertification}
            onAddLanguage={onAddLanguage}
            onUpdateLanguage={onUpdateLanguage}
            onRemoveLanguage={onRemoveLanguage}
            onGenerateAISummary={onGenerateAISummary}
          />
        </TabsContent>

        {/* Preview Content */}
        <TabsContent value="preview" className="flex-1 m-0 p-0">
          <CVPreview cvData={cvData} zoom={55} compact previewId="cv-preview-mobile-view" />
        </TabsContent>
      </Tabs>

      {/* Always-mounted export target for mobile PDF generation */}
      <div
        className="fixed -left-[10000px] top-0 opacity-0 pointer-events-none"
        aria-hidden="true"
      >
        <CVPreview cvData={cvData} zoom={85} previewId="cv-preview-content" />
      </div>
    </div>
  );
}