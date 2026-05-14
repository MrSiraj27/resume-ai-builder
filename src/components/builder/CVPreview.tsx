"use client";

import { CVData } from "@/types/cv";

interface CVPreviewProps {
  cvData: CVData;
  zoom?: number;
  compact?: boolean;
  previewId?: string;
}

export function CVPreview({ cvData, zoom = 85, compact = false, previewId = "cv-preview-content" }: CVPreviewProps) {
  const { personalInfo, summary, experience, education, skills, projects, certifications, languages } = cvData;
  const scale = zoom / 100;
  // A4 at 96dpi: 210mm ≈ 794px, 297mm ≈ 1123px
  const A4_WIDTH_PX  = 794;
  const A4_HEIGHT_PX = 1123;

  const asHtml = (value: string) => {
    const looksLikeHtml = /<\/?[a-z][\s\S]*>/i.test(value);
    return looksLikeHtml ? value : value.replace(/\n/g, "<br />");
  };

  return (
    <div className={`${compact ? "w-full" : "w-[55%]"} flex flex-col bg-zinc-900 overflow-hidden`}>
      <div className={`flex-1 overflow-auto ${compact ? "p-3" : "p-8"} flex justify-center items-start`}>
        {/* Outer wrapper keeps the scrollable area sized correctly */}
        <div
          style={{
            width:  A4_WIDTH_PX  * scale,
            height: A4_HEIGHT_PX * scale,
            flexShrink: 0,
          }}
        >
          {/* Inner div is always A4 size; CSS scale shrinks it visually */}
          <div
            id={previewId}
            className="bg-white text-black shadow-2xl"
            style={{
              width:  A4_WIDTH_PX,
              minHeight: A4_HEIGHT_PX,
              padding: "40px 56px",   /* ~15mm top/bottom, ~21mm left/right at 96dpi */
              fontSize: "10pt",
              lineHeight: "1.5",
              transformOrigin: "top left",
              transform: `scale(${scale})`,
              boxSizing: "border-box",
            }}
          >
            {/* ── Header ── */}
            <div className="text-center border-b-2 border-black pb-4 mb-4">
              <h1 style={{ fontSize: "22pt", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", margin: 0 }}>
                {personalInfo.firstName} {personalInfo.lastName}
              </h1>
              {personalInfo.jobTitle && (
                <p style={{ fontSize: "12pt", color: "#374151", marginTop: 4 }}>{personalInfo.jobTitle}</p>
              )}
            </div>

            {/* ── Contact ── */}
            <div style={{ textAlign: "center", fontSize: "9pt", color: "#4B5563", marginBottom: 20 }}>
              {personalInfo.email && <span>{personalInfo.email}</span>}
              {personalInfo.phone    && <span> • {personalInfo.phone}</span>}
              {personalInfo.location && <span> • {personalInfo.location}</span>}
              {personalInfo.linkedin && <span> • {personalInfo.linkedin}</span>}
              {personalInfo.portfolio && <span> • {personalInfo.portfolio}</span>}
            </div>

            {/* ── Summary ── */}
            {summary && (
              <Section title="Professional Summary">
                <div
                  className="cv-rich-preview"
                  style={{ fontSize: "9.5pt", lineHeight: 1.6, margin: 0 }}
                  dangerouslySetInnerHTML={{ __html: asHtml(summary) }}
                />
              </Section>
            )}

            {/* ── Experience ── */}
            {experience.length > 0 && (
              <Section title="Work Experience">
                {experience.map((exp) => (
                  <div key={exp.id} style={{ marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <strong style={{ fontSize: "10pt" }}>{exp.jobTitle}</strong>
                      <span style={{ fontSize: "9pt", color: "#6B7280", whiteSpace: "nowrap", marginLeft: 8 }}>
                        {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                      </span>
                    </div>
                    <p style={{ fontStyle: "italic", color: "#374151", margin: "2px 0 4px", fontSize: "9.5pt" }}>{exp.company}</p>
                    {exp.description && (
                      <div
                        className="cv-rich-preview"
                        style={{ fontSize: "9.5pt", lineHeight: 1.55 }}
                        dangerouslySetInnerHTML={{ __html: asHtml(exp.description) }}
                      />
                    )}
                  </div>
                ))}
              </Section>
            )}

            {/* ── Education ── */}
            {education.length > 0 && (
              <Section title="Education">
                {education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <strong style={{ fontSize: "10pt" }}>{edu.institution}</strong>
                      <span style={{ fontSize: "9pt", color: "#6B7280", whiteSpace: "nowrap", marginLeft: 8 }}>
                        {edu.startDate} – {edu.current ? "Present" : edu.endDate}
                      </span>
                    </div>
                    <p style={{ color: "#374151", margin: "2px 0 0", fontSize: "9.5pt" }}>
                      {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ""}
                    </p>
                  </div>
                ))}
              </Section>
            )}

            {/* ── Skills ── */}
            {skills.length > 0 && (
              <Section title="Skills">
                <div style={{ fontSize: "9.5pt", color: "#374151", lineHeight: 1.5 }}>
                  {skills.map((skill) => skill.name).join(", ")}
                </div>
              </Section>
            )}

            {/* ── Projects ── */}
            {projects.length > 0 && (
              <Section title="Projects">
                {projects.map((project) => (
                  <div key={project.id} style={{ marginBottom: 10 }}>
                    <strong style={{ fontSize: "10pt" }}>{project.name}</strong>
                    {project.description && (
                      <div
                        className="cv-rich-preview"
                        style={{ fontSize: "9.5pt", color: "#374151", margin: "2px 0 0" }}
                        dangerouslySetInnerHTML={{ __html: asHtml(project.description) }}
                      />
                    )}
                    {project.link && (
                      <p style={{ fontSize: "9pt", color: "#2563EB", margin: "2px 0 0" }}>{project.link}</p>
                    )}
                  </div>
                ))}
              </Section>
            )}

            {/* ── Certifications ── */}
            {certifications.length > 0 && (
              <Section title="Certifications">
                {certifications.map((cert) => (
                  <div key={cert.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontWeight: 600, fontSize: "9.5pt" }}>{cert.name}</span>
                    <span style={{ fontSize: "9pt", color: "#6B7280" }}>
                      {cert.issuingOrganization}{cert.date ? ` • ${cert.date}` : ""}
                    </span>
                  </div>
                ))}
              </Section>
            )}

            {/* ── Languages ── */}
            {languages.length > 0 && (
              <Section title="Languages">
                <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                  {languages.map((lang) => (
                    <span key={lang.id} style={{ fontSize: "9.5pt" }}>
                      <strong>{lang.name}</strong>
                      {lang.proficiency && <span style={{ color: "#6B7280" }}> – {lang.proficiency}</span>}
                    </span>
                  ))}
                </div>
              </Section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h2
        style={{
          fontSize: "8pt",
          fontWeight: 900,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "#9CA3AF",
          borderBottom: "1px solid #D1D5DB",
          paddingBottom: 3,
          marginBottom: 8,
          marginTop: 0,
        }}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}
