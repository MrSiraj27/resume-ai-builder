"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function CTASection() {
  return (
    <motion.section
      id="cta"
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-24 lg:mb-32"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6 }}
    >
      <div className="relative p-6 sm:p-10 md:p-24 rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden text-center glass-panel border border-outline-variant/30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none"></div>
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold font-headline mb-6 sm:mb-8 leading-tight">Ready to Elevate Your <br /><span className="text-gradient">Professional Identity?</span></h2>
          <p className="text-outline text-base sm:text-lg max-w-2xl mx-auto mb-8 sm:mb-12">
            Join 50,000+ professionals who have secured interviews at top-tier companies using Resumora.
          </p>
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.2 }}
          >
            <Link href="/builder" className="w-full sm:w-auto px-10 py-5 rounded-full bg-gradient-primary text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all active:scale-95">
              Create My Resume Now
            </Link>
            <a href="mailto:support@digitalatelier.app" className="w-full sm:w-auto px-10 py-5 rounded-full bg-white/5 border border-outline-variant/40 font-semibold hover:bg-white/10 transition-all">
              Talk to Career Expert
            </a>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}