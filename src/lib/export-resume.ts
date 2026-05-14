import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
} from "docx";
import { CVData } from "@/types/cv";
import { downloadFile } from "./download-utils";

export const exportToDocx = async (data: CVData) => {
  const fullName = `${data.personalInfo.firstName} ${data.personalInfo.lastName}`.trim() || "Resume";

  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        // Header
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: fullName,
              bold: true,
              size: 32,
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: `${data.personalInfo.jobTitle} | ${data.personalInfo.location}`,
              size: 20,
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: `${data.personalInfo.email} | ${data.personalInfo.phone}`,
              size: 20,
            }),
          ],
          spacing: { after: 200 },
        }),

        // Summary
        ...(data.summary ? [
          new Paragraph({
            text: "SUMMARY",
            heading: HeadingLevel.HEADING_2,
            border: { bottom: { color: "auto", size: 1, space: 1, style: BorderStyle.SINGLE } },
          }),
          new Paragraph({
            text: data.summary,
            spacing: { before: 100, after: 200 },
          }),
        ] : []),

        // Experience
        ...(data.experience?.length ? [
          new Paragraph({
            text: "EXPERIENCE",
            heading: HeadingLevel.HEADING_2,
            border: { bottom: { color: "auto", size: 1, space: 1, style: BorderStyle.SINGLE } },
          }),
          ...data.experience.flatMap((exp) => [
            new Paragraph({
              children: [
                new TextRun({ text: exp.company, bold: true }),
                new TextRun({ text: ` | ${exp.jobTitle}`, italics: true }),
              ],
              spacing: { before: 100 },
            }),
            new Paragraph({
              text: `${exp.startDate} - ${exp.endDate}`,
              spacing: { after: 100 },
            }),
            new Paragraph({
              text: exp.description,
              spacing: { after: 200 },
            }),
          ])
        ] : []),

        // Education
        ...(data.education?.length ? [
          new Paragraph({
            text: "EDUCATION",
            heading: HeadingLevel.HEADING_2,
            border: { bottom: { color: "auto", size: 1, space: 1, style: BorderStyle.SINGLE } },
          }),
          ...data.education.flatMap((edu) => [
            new Paragraph({
              children: [
                new TextRun({ text: edu.institution, bold: true }),
                new TextRun({ text: ` | ${edu.degree}`, italics: true }),
              ],
              spacing: { before: 100 },
            }),
            new Paragraph({
              text: `${edu.startDate} - ${edu.endDate}`,
              spacing: { after: 200 },
            }),
          ])
        ] : []),

        // Skills
        ...(data.skills?.length ? [
          new Paragraph({
            text: "SKILLS",
            heading: HeadingLevel.HEADING_2,
            border: { bottom: { color: "auto", size: 1, space: 1, style: BorderStyle.SINGLE } },
          }),
          new Paragraph({
            text: data.skills.map(s => s.name).join(", "),
            spacing: { before: 100, after: 200 },
          })
        ] : []),

        // Projects
        ...(data.projects?.length ? [
          new Paragraph({
            text: "PROJECTS",
            heading: HeadingLevel.HEADING_2,
            border: { bottom: { color: "auto", size: 1, space: 1, style: BorderStyle.SINGLE } },
          }),
          ...data.projects.flatMap((proj) => [
            new Paragraph({
              children: [
                new TextRun({ text: proj.name, bold: true }),
              ],
              spacing: { before: 100 },
            }),
            new Paragraph({
              text: proj.description,
              spacing: { after: 200 },
            }),
          ])
        ] : []),
      ],
    }],
  });

  try {
    const blob = await Packer.toBlob(doc);
    const filename = `${fullName.replace(/\s+/g, "_")}_Resume.docx`;
    await downloadFile(blob, filename);
  } catch (error) {
    throw error;
  }
};
