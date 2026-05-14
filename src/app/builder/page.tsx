"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useCVForm } from "@/hooks/useCVForm";
import { BuilderNavbar } from "@/components/builder/BuilderNavbar";
import { CVForm } from "@/components/builder/CVForm";
import { CVPreview } from "@/components/builder/CVPreview";
import { FloatingAIButton } from "@/components/builder/FloatingAIButton";
import { MobileBuilder } from "@/components/builder/MobileBuilder";
import { LoginModal } from "@/components/auth/LoginModal";
import { useAuth } from "@/components/auth/AuthProvider";
import { saveResumeData } from "@/lib/db";
import { CONFIG } from "@/lib/firebase-constants";

const PENDING_EXPORT_KEY = "resumeai_pending_export";

export default function BuilderPage() {
  const [isMobile, setIsMobile] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const pendingExportRef = useRef(false);
  const { user, loading } = useAuth();
  const zoom = CONFIG.PREVIEW.DEFAULT_ZOOM;

  const {
    cvData,
    updatePersonalInfo,
    updateSummary,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    addCertification,
    updateCertification,
    removeCertification,
    addLanguage,
    updateLanguage,
    removeLanguage,
    calculateStrength,
    generateAISummary,
  } = useCVForm();

  const strength = useMemo(() => calculateStrength(), [calculateStrength]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)");
    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);

    setIsMobile(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  // Auto-save to Firestore
  useEffect(() => {
    if (user && cvData) {
      const timer = setTimeout(() => {
        saveResumeData(user.uid, cvData).catch(() => {});
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [user, cvData]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!loading && user && window.sessionStorage.getItem(PENDING_EXPORT_KEY) === "1") {
      window.sessionStorage.removeItem(PENDING_EXPORT_KEY);
      exportPdf();
    }
  }, [loading, user]);



  const exportPdf = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const html2pdfModule = (await import("html2pdf.js")) as unknown as {
        default?: unknown;
        html2pdf?: unknown;
      };
      const html2pdf =
        html2pdfModule.default ?? html2pdfModule.html2pdf ?? html2pdfModule;
      if (typeof html2pdf !== "function") {
        throw new Error("PDF exporter failed to load. Please refresh and try again.");
      }

      const element = document.getElementById("cv-preview-content");
      if (!element) {
        throw new Error("Preview not found. Please ensure you're on the builder page.");
      }

      const firstName = cvData.personalInfo.firstName || "Resume";
      const lastName = cvData.personalInfo.lastName || "";
      const fileName = `${firstName}_${lastName}`.trim().replace(/\s+/g, "_") + ".pdf";

      // Temporarily remove CSS transform so html2pdf captures full-size A4
      const prevTransform = element.style.transform;
      const prevTransformOrigin = element.style.transformOrigin;
      const prevMarginBottom = element.style.marginBottom;
      element.style.transform = "none";
      element.style.transformOrigin = "unset";
      element.style.marginBottom = "0";

      const pxWidth = element.scrollWidth;
      const pxHeight = Math.max(element.scrollHeight, 1123);

      const opt = {
        margin: 0,
        filename: fileName,
        image: { type: "jpeg" as const, quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          width: pxWidth,
          windowWidth: pxWidth,
        },
        jsPDF: { unit: "px", format: [pxWidth, pxHeight], orientation: "portrait" as const },
      };

      try {
        await (html2pdf as () => {
          set: (options: unknown) => {
            from: (source: HTMLElement) => { save: () => Promise<void> };
          };
        })()
          .set(opt)
          .from(element)
          .save();
      } finally {
        // Always restore the transform
        element.style.transform = prevTransform;
        element.style.transformOrigin = prevTransformOrigin;
        element.style.marginBottom = prevMarginBottom;
      }
    } catch (error) {
      // ignore
      const message =
        error instanceof Error ? error.message : "Failed to export PDF. Please try again.";
      alert(message);
    } finally {
      setIsExporting(false);
    }
  };

  const handleExport = async () => {
    if (loading) {
      return;
    }

    if (!user) {
      pendingExportRef.current = true;
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(PENDING_EXPORT_KEY, "1");
      }
      setShowLoginModal(true);
    } else {
      await exportPdf();
    }
  };

  const handleLoginSuccess = () => {
    setShowLoginModal(false);
    if (pendingExportRef.current) {
      pendingExportRef.current = false;
      if (typeof window !== "undefined") {
        window.sessionStorage.removeItem(PENDING_EXPORT_KEY);
      }
      exportPdf();
    }
  };

  if (isMobile) {
    return (
      <>
        <MobileBuilder
          cvData={cvData}
          onUpdatePersonalInfo={updatePersonalInfo}
          onUpdateSummary={updateSummary}
          onAddExperience={addExperience}
          onUpdateExperience={updateExperience}
          onRemoveExperience={removeExperience}
          onAddEducation={addEducation}
          onUpdateEducation={updateEducation}
          onRemoveEducation={removeEducation}
          onAddSkill={addSkill}
          onRemoveSkill={removeSkill}
          onAddProject={addProject}
          onUpdateProject={updateProject}
          onRemoveProject={removeProject}
          onAddCertification={addCertification}
          onUpdateCertification={updateCertification}
          onRemoveCertification={removeCertification}
          onAddLanguage={addLanguage}
          onUpdateLanguage={updateLanguage}
          onRemoveLanguage={removeLanguage}
          onGenerateAISummary={generateAISummary}
          strength={strength}
          onExport={handleExport}
        />

        {showLoginModal && (
          <LoginModal
            onClose={() => setShowLoginModal(false)}
            onLoginSuccess={handleLoginSuccess}
          />
        )}
      </>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-zinc-950">
      <BuilderNavbar
        onExport={handleExport}
        isExporting={isExporting}
        onSave={() => user && saveResumeData(user.uid, cvData)}
      />

      <main className="flex flex-1 overflow-hidden relative z-10">
        <CVForm
          cvData={cvData}
          onUpdatePersonalInfo={updatePersonalInfo}
          onUpdateSummary={updateSummary}
          onAddExperience={addExperience}
          onUpdateExperience={updateExperience}
          onRemoveExperience={removeExperience}
          onAddEducation={addEducation}
          onUpdateEducation={updateEducation}
          onRemoveEducation={removeEducation}
          onAddSkill={addSkill}
          onRemoveSkill={removeSkill}
          onAddProject={addProject}
          onUpdateProject={updateProject}
          onRemoveProject={removeProject}
          onAddCertification={addCertification}
          onUpdateCertification={updateCertification}
          onRemoveCertification={removeCertification}
          onAddLanguage={addLanguage}
          onUpdateLanguage={updateLanguage}
          onRemoveLanguage={removeLanguage}
          onGenerateAISummary={generateAISummary}
        />

        <CVPreview cvData={cvData} zoom={zoom} />
      </main>

      <FloatingAIButton />

      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </div>
  );
}
