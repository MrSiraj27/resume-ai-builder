"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Input Details",
    description: "Import your LinkedIn profile or enter your basic career history manually.",
  },
  {
    number: "02",
    title: "AI Enhancement",
    description: "Let the AI polish your grammar and optimize for industry-specific keywords.",
  },
  {
    number: "03",
    title: "Select & Export",
    description: "Choose from dozens of premium templates and download your new career identity.",
  },
];

export function HowItWorks() {
  return (
    <motion.section
      id="how-it-works"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 sm:mb-32 lg:mb-48"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="text-center mb-12 sm:mb-20"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl sm:text-4xl font-bold font-headline mb-4">The Atelier Process</h2>
        <p className="text-outline">From basic info to executive resume in three steps.</p>
      </motion.div>
      <div className="relative flex flex-col md:flex-row justify-between items-center gap-16">
        {/* Connecting Line */}
        <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent -z-10"></div>
        {/* Step 1 */}
        <motion.div
          className="flex flex-col items-center text-center max-w-[280px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          <div className="w-16 h-16 rounded-full bg-surface-container-high border-2 border-primary flex items-center justify-center mb-8 relative">
            <span className="text-xl font-bold text-primary">01</span>
            <div className="absolute -bottom-2 w-4 h-4 bg-primary blur-md"></div>
          </div>
          <h4 className="text-lg font-semibold mb-3 font-headline">Input Details</h4>
          <p className="text-sm text-outline">Import your LinkedIn profile or enter your basic career history manually.</p>
        </motion.div>
        {/* Step 2 */}
        <motion.div
          className="flex flex-col items-center text-center max-w-[280px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.15 }}
        >
          <div className="w-16 h-16 rounded-full bg-surface-container-high border-2 border-secondary flex items-center justify-center mb-8 relative">
            <span className="text-xl font-bold text-secondary">02</span>
            <div className="absolute -bottom-2 w-4 h-4 bg-secondary blur-md"></div>
          </div>
          <h4 className="text-lg font-semibold mb-3 font-headline">AI Enhancement</h4>
          <p className="text-sm text-outline">Let the AI polish your grammar and optimize for industry-specific keywords.</p>
        </motion.div>
        {/* Step 3 */}
        <motion.div
          className="flex flex-col items-center text-center max-w-[280px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.25 }}
        >
          <div className="w-16 h-16 rounded-full bg-surface-container-high border-2 border-primary flex items-center justify-center mb-8 relative">
            <span className="text-xl font-bold text-primary">03</span>
            <div className="absolute -bottom-2 w-4 h-4 bg-primary blur-md"></div>
          </div>
          <h4 className="text-lg font-semibold mb-3 font-headline">Select & Export</h4>
          <p className="text-sm text-outline">Choose from dozens of premium templates and download your new career identity.</p>
        </motion.div>
      </div>
    </motion.section>
  );
}