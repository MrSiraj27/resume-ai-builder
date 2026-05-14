"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "psychology",
    title: "AI Content Generation",
    description:
      "Stop staring at blank pages. Our AI suggests impactful bullet points based on your job title.",
    tone: "primary",
  },
  {
    icon: "visibility",
    title: "Real-time Preview",
    description:
      "See changes instantly as you type. Professional formatting is applied in real-time on our paper-like canvas.",
    tone: "secondary",
  },
  {
    icon: "verified_user",
    title: "ATS Optimization",
    description:
      "Pass the digital gatekeepers. Our templates are architected to be 100% readable by hiring algorithms.",
    tone: "primary",
  },
  {
    icon: "file_download",
    title: "Instant DOCX Export",
    description:
      "Download your polished resume in professional PDF or editable DOCX formats with one click.",
    tone: "secondary",
  },
];

export function FeaturesSection() {
  return (
    <motion.section
      id="features"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-24 lg:mb-32"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <div className="mb-10 sm:mb-16">
        <h2 className="text-2xl sm:text-3xl font-bold font-headline mb-4">Crafted with Precision</h2>
        <div className="h-1 w-20 bg-gradient-primary rounded-full"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            className="group p-8 rounded-2xl bg-surface-container-low border border-outline-variant/10 hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
          >
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${feature.tone === "primary" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"}`}
            >
              <span className="material-symbols-outlined">{feature.icon}</span>
            </div>
            <h3 className="text-lg font-semibold font-headline mb-3">{feature.title}</h3>
            <p className="text-sm text-outline leading-relaxed">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}