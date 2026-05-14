"use client";

import { useState, useCallback, useEffect } from "react";
import { CVData, defaultCVData, Experience, Education, Skill, Project, Certification, Language } from "@/types/cv";
import { CONFIG } from "@/lib/firebase-constants";

const LOCAL_STORAGE_KEY = "cv-data";

export function useCVForm() {
  const [cvData, setCVData] = useState<CVData>(() => {
    if (typeof window === "undefined") {
      return defaultCVData;
    }
    try {
      const savedData = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      return savedData ? JSON.parse(savedData) : defaultCVData;
    } catch (error) {
      return defaultCVData;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cvData));
    } catch (error) {
    }
  }, [cvData]);

  const updatePersonalInfo = useCallback((field: string, value: string) => {
    setCVData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value,
      },
    }));
  }, []);

  const updateSummary = useCallback((value: string) => {
    setCVData((prev) => ({
      ...prev,
      summary: value,
    }));
  }, []);

  const generateAISummary = useCallback((summary: string) => {
    setCVData((prev) => ({
      ...prev,
      summary: summary,
    }));
  }, []);

  // Experience
  const addExperience = useCallback(() => {
    const newExperience: Experience = {
      id: crypto.randomUUID(),
      company: "",
      jobTitle: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    };
    setCVData((prev) => ({
      ...prev,
      experience: [...prev.experience, newExperience],
    }));
  }, []);

  const updateExperience = useCallback((id: string, field: string, value: string | boolean) => {
    setCVData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    }));
  }, []);

  const removeExperience = useCallback((id: string) => {
    setCVData((prev) => ({
      ...prev,
      experience: prev.experience.filter((exp) => exp.id !== id),
    }));
  }, []);

  // Education
  const addEducation = useCallback(() => {
    const newEducation: Education = {
      id: crypto.randomUUID(),
      institution: "",
      degree: "",
      fieldOfStudy: "",
      startDate: "",
      endDate: "",
      current: false,
    };
    setCVData((prev) => ({
      ...prev,
      education: [...prev.education, newEducation],
    }));
  }, []);

  const updateEducation = useCallback((id: string, field: string, value: string | boolean) => {
    setCVData((prev) => ({
      ...prev,
      education: prev.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    }));
  }, []);

  const removeEducation = useCallback((id: string) => {
    setCVData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  }, []);

  // Skills
  const addSkill = useCallback((name: string) => {
    if (!name.trim()) return;
    const newSkill: Skill = {
      id: crypto.randomUUID(),
      name: name.trim(),
    };
    setCVData((prev) => ({
      ...prev,
      skills: [...prev.skills, newSkill],
    }));
  }, []);

  const removeSkill = useCallback((id: string) => {
    setCVData((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill.id !== id),
    }));
  }, []);

  // Projects
  const addProject = useCallback(() => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: "",
      description: "",
      link: "",
    };
    setCVData((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
    }));
  }, []);

  const updateProject = useCallback((id: string, field: string, value: string) => {
    setCVData((prev) => ({
      ...prev,
      projects: prev.projects.map((proj) =>
        proj.id === id ? { ...proj, [field]: value } : proj
      ),
    }));
  }, []);

  const removeProject = useCallback((id: string) => {
    setCVData((prev) => ({
      ...prev,
      projects: prev.projects.filter((proj) => proj.id !== id),
    }));
  }, []);

  // Certifications
  const addCertification = useCallback(() => {
    const newCert: Certification = {
      id: crypto.randomUUID(),
      name: "",
      issuingOrganization: "",
      date: "",
    };
    setCVData((prev) => ({
      ...prev,
      certifications: [...prev.certifications, newCert],
    }));
  }, []);

  const updateCertification = useCallback((id: string, field: string, value: string) => {
    setCVData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((cert) =>
        cert.id === id ? { ...cert, [field]: value } : cert
      ),
    }));
  }, []);

  const removeCertification = useCallback((id: string) => {
    setCVData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((cert) => cert.id !== id),
    }));
  }, []);

  // Languages
  const addLanguage = useCallback(() => {
    const newLang: Language = {
      id: crypto.randomUUID(),
      name: "",
      proficiency: "",
    };
    setCVData((prev) => ({
      ...prev,
      languages: [...prev.languages, newLang],
    }));
  }, []);

  const updateLanguage = useCallback((id: string, field: string, value: string) => {
    setCVData((prev) => ({
      ...prev,
      languages: prev.languages.map((lang) =>
        lang.id === id ? { ...lang, [field]: value } : lang
      ),
    }));
  }, []);

  const removeLanguage = useCallback((id: string) => {
    setCVData((prev) => ({
      ...prev,
      languages: prev.languages.filter((lang) => lang.id !== id),
    }));
  }, []);

  const calculateStrength = useCallback(() => {
    let score = 0;
    const { personalInfo, summary, experience, education, skills, projects, certifications, languages } = cvData;

    // Personal Info (20 points)
    if (personalInfo.firstName) score += 3;
    if (personalInfo.lastName) score += 3;
    if (personalInfo.email) score += 3;
    if (personalInfo.phone) score += 3;
    if (personalInfo.jobTitle) score += 4;
    if (personalInfo.location) score += 4;

    // Summary (15 points)
    if (summary.length > CONFIG.RESUME_STRENGTH.MIN_SUMMARY_LENGTH) score += 15;

    // Experience (25 points)
    if (experience.length > 0) {
      score += 10;
      experience.forEach((exp) => {
        if (exp.company && exp.jobTitle) score += 5;
      });
    }

    // Education (15 points)
    if (education.length > 0) {
      score += 15;
    }

    // Skills (15 points)
    if (skills.length >= CONFIG.RESUME_STRENGTH.MIN_SKILLS_COUNT) score += 15;

    // Projects (5 points)
    if (projects.length > 0) score += 5;

    // Certifications (5 points)
    if (certifications.length > 0) score += 5;

    // Languages (5 points)
    if (languages.length > 0) score += 5;

    return Math.min(score, CONFIG.RESUME_STRENGTH.MAX_SCORE);
  }, [cvData]);

  return {
    cvData,
    setCVData,
    updatePersonalInfo,
    updateSummary,
    generateAISummary,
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
  };
}