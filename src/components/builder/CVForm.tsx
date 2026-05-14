"use client";

import { useState, useCallback } from "react";
import { PersonalInfo } from "./FormSections/PersonalInfo";
import { Summary } from "./FormSections/Summary";
import { Experience } from "./FormSections/Experience";
import { Education } from "./FormSections/Education";
import { Skills } from "./FormSections/Skills";
import { Projects } from "./FormSections/Projects";
import { Certifications } from "./FormSections/Certifications";
import { Languages } from "./FormSections/Languages";
import { CVData } from "@/types/cv";
import { ChevronDown, ChevronUp } from "lucide-react";
import { generateWithAI } from "@/lib/gemini";

interface CVFormProps {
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
}

const sectionIcons: Record<string, string> = {
  "Personal Information": "person",
  "Professional Summary": "description",
  "Work Experience": "work",
  Education: "school",
  Skills: "psychology",
  Projects: "folder",
  Certifications: "verified",
  Languages: "language",
};

function AIErrorToast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-24 right-6 z-50 max-w-sm bg-red-900/90 border border-red-700 text-red-200 rounded-xl px-4 py-3 shadow-lg flex items-start gap-3">
      <span className="text-red-400 mt-0.5">⚠</span>
      <p className="text-sm flex-1">{message}</p>
      <button onClick={onClose} className="text-red-400 hover:text-white ml-2 shrink-0">✕</button>
    </div>
  );
}

export function CVForm({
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
}: CVFormProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    "Personal Information": true,
    "Professional Summary": true,
    "Work Experience": true,
    Education: true,
    Skills: false,
    Projects: false,
    Certifications: false,
    Languages: false,
  });

  const [generatingField, setGeneratingField] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleAIError = useCallback((msg: string) => {
    setAiError(msg);
    setTimeout(() => setAiError(null), 5000);
  }, []);

  const isAnyGenerating = generatingField !== null;

  const handleGenerateSummary = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (isAnyGenerating) return;

    setGeneratingField("summary");
    try {
      const prompt = `Generate a professional resume summary based on this profile data:\n${JSON.stringify(cvData)}`;
      const result = await generateWithAI(prompt, "summary");

      if (result.text) {
        onGenerateAISummary(result.text);
      } else {
        handleAIError(result.error ?? "The AI couldn't generate a summary. Please try again.");
      }
    } catch (error) {
      // ignore
      handleAIError("An unexpected error occurred while generating the summary. Please try again later.");
    } finally {
      setGeneratingField(null);
    }
  };

  const handleGenerateExperience = async (id: string) => {
    if (isAnyGenerating) return;

    const experience = cvData.experience.find((item) => item.id === id);
    if (!experience) return;

    setGeneratingField(`experience-${id}`);
    try {
      const prompt = `Write 3 to 5 concise, ATS-friendly bullet points for this work experience in plain text.\nJob title: ${experience.jobTitle}\nCompany: ${experience.company}\nCurrent description: ${experience.description}\nCandidate role target: ${cvData.personalInfo.jobTitle}`;
      const result = await generateWithAI(prompt, "experience");

      if (result.text) {
        onUpdateExperience(id, "description", result.text);
      } else {
        handleAIError(result.error ?? "The AI couldn't generate experience content. Please try again.");
      }
    } catch (error) {
      // ignore
      handleAIError("An unexpected error occurred while generating experience content.");
    } finally {
      setGeneratingField(null);
    }
  };

  const handleGenerateProject = async (id: string) => {
    if (isAnyGenerating) return;

    const project = cvData.projects.find((item) => item.id === id);
    if (!project) return;

    setGeneratingField(`project-${id}`);
    try {
      const prompt = `Write a concise, impact-focused project description in 2 to 4 bullet points.\nProject name: ${project.name}\nCurrent description: ${project.description}\nTarget role: ${cvData.personalInfo.jobTitle}`;
      const result = await generateWithAI(prompt, "project");

      if (result.text) {
        onUpdateProject(id, "description", result.text);
      } else {
        handleAIError(result.error ?? "The AI couldn't generate project content. Please try again.");
      }
    } catch (error) {
      // ignore
      handleAIError("An unexpected error occurred while generating project content.");
    } finally {
      setGeneratingField(null);
    }
  };

  const handleGenerateSkills = async () => {
    if (isAnyGenerating) return;

    setGeneratingField("skills");
    try {
      const prompt = `Suggest 8 to 12 resume skills for this candidate. Return only comma-separated skill names.\nTarget role: ${cvData.personalInfo.jobTitle}\nExperience summary: ${cvData.experience.map((exp) => `${exp.jobTitle} at ${exp.company}`).join(", ")}`;
      const result = await generateWithAI(prompt, "skills");

      if (!result.text) {
        handleAIError(result.error ?? "The AI couldn't generate skills. Please try again.");
        return;
      }

      const existing = new Set(cvData.skills.map((skill) => skill.name.trim().toLowerCase()));
      const candidates = result.text
        .split(/[\n,]/)
        .map((value) => value.replace(/^[-*\d.\s]+/, "").trim())
        .filter(Boolean);

      let added = 0;
      for (const name of candidates) {
        const key = name.toLowerCase();
        if (!existing.has(key)) {
          onAddSkill(name);
          existing.add(key);
          added += 1;
        }
      }

      if (added === 0) {
        handleAIError("No new skills were generated. Try adding more role details and try again.");
      }
    } catch (error) {
      // ignore
      handleAIError("An unexpected error occurred while generating skills.");
    } finally {
      setGeneratingField(null);
    }
  };

  const SectionHeader = ({ title }: { title: string }) => (
    <div
      className="flex items-center justify-between p-4 cursor-pointer"
      onClick={() => toggleSection(title)}
    >
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-gray-600 dark:text-gray-400">
            {sectionIcons[title]}
          </span>
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        <div className="flex items-center gap-2">
          {title === "Professional Summary" && (
            <button
              onClick={handleGenerateSummary}
              disabled={isAnyGenerating}
              className="flex items-center gap-2 rounded-md bg-blue-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isAnyGenerating ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  <span>AI is generating...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-sm">auto_awesome</span>
                  <span>Generate with AI</span>
                </>
              )}
            </button>
          )}
          <button>
            {openSections[title] ? (
              <ChevronUp className="h-5 w-5" />
            ) : (
              <ChevronDown className="h-5 w-5" />
            )}
          </button>
        </div>
    </div>
  );

  return (
    <div className="w-full lg:w-[45%] flex flex-col lg:border-r border-slate-800 bg-zinc-950 overflow-y-auto">
      <div className="p-4 md:p-8 space-y-6 md:space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold tracking-tight text-slate-100">Editor</h3>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border border-gray-200 dark:border-gray-800">
            <SectionHeader title="Personal Information" />
            {openSections["Personal Information"] && (
              <div className="p-4 pt-0">
                <PersonalInfo data={cvData.personalInfo} onUpdate={onUpdatePersonalInfo} />
              </div>
            )}
          </div>

          <div className="rounded-lg border border-gray-200 dark:border-gray-800">
            <SectionHeader title="Professional Summary" />
            {openSections["Professional Summary"] && (
              <div className="p-4 pt-0">
                <Summary value={cvData.summary} onChange={onUpdateSummary} />
              </div>
            )}
          </div>

          <div className="rounded-lg border border-gray-200 dark:border-gray-800">
            <SectionHeader title="Work Experience" />
            {openSections["Work Experience"] && (
              <div className="p-4 pt-0">
                <Experience
                  data={cvData.experience}
                  onAdd={onAddExperience}
                  onUpdate={onUpdateExperience}
                  onRemove={onRemoveExperience}
                  onAIGenerate={handleGenerateExperience}
                  generatingId={generatingField?.startsWith("experience-") ? generatingField.replace("experience-", "") : null}
                />
              </div>
            )}
          </div>

          <div className="rounded-lg border border-gray-200 dark:border-gray-800">
            <SectionHeader title="Education" />
            {openSections["Education"] && (
              <div className="p-4 pt-0">
                <Education
                  data={cvData.education}
                  onAdd={onAddEducation}
                  onUpdate={onUpdateEducation}
                  onRemove={onRemoveEducation}
                />
              </div>
            )}
          </div>

          <div className="rounded-lg border border-gray-200 dark:border-gray-800">
            <SectionHeader title="Skills" />
            {openSections["Skills"] && (
              <div className="p-4 pt-0">
                <Skills
                  data={cvData.skills}
                  onAdd={onAddSkill}
                  onRemove={onRemoveSkill}
                  onAIGenerate={handleGenerateSkills}
                  isGenerating={isAnyGenerating}
                />
              </div>
            )}
          </div>

          <div className="rounded-lg border border-gray-200 dark:border-gray-800">
            <SectionHeader title="Projects" />
            {openSections["Projects"] && (
              <div className="p-4 pt-0">
                <Projects
                  data={cvData.projects}
                  onAdd={onAddProject}
                  onUpdate={onUpdateProject}
                  onRemove={onRemoveProject}
                  onAIGenerate={handleGenerateProject}
                  generatingId={generatingField?.startsWith("project-") ? generatingField.replace("project-", "") : null}
                />
              </div>
            )}
          </div>

          <div className="rounded-lg border border-gray-200 dark:border-gray-800">
            <SectionHeader title="Certifications" />
            {openSections["Certifications"] && (
              <div className="p-4 pt-0">
                <Certifications
                  data={cvData.certifications}
                  onAdd={onAddCertification}
                  onUpdate={onUpdateCertification}
                  onRemove={onRemoveCertification}
                />
              </div>
            )}
          </div>

          <div className="rounded-lg border border-gray-200 dark:border-gray-800">
            <SectionHeader title="Languages" />
            {openSections["Languages"] && (
              <div className="p-4 pt-0">
                <Languages
                  data={cvData.languages}
                  onAdd={onAddLanguage}
                  onUpdate={onUpdateLanguage}
                  onRemove={onRemoveLanguage}
                />
              </div>
            )}
          </div>
        </div>
      </div>
      {aiError && <AIErrorToast message={aiError} onClose={() => setAiError(null)} />}
    </div>
  );
}

