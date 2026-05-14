"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center mb-20 sm:mb-24 lg:mb-32 relative pt-24 sm:pt-28 lg:pt-32">
      <div className="hero-glow -top-20 -left-20"></div>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col gap-6"
      >
        <span className="text-primary text-xs font-medium tracking-[0.2em] uppercase">The Future of Employment</span>
        <h1 className="text-3xl sm:text-4xl lg:text-7xl font-bold tracking-tight font-headline leading-[1.1]">
          Build Professional <span className="text-gradient">Resumes</span> with AI
        </h1>
        <p className="text-base sm:text-lg text-outline leading-relaxed max-w-lg font-body">
          Create ATS-optimized resumes in minutes with intelligent AI assistance. Resumora curates your career highlights into executive-grade documents.
        </p>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mt-4 w-full sm:w-auto">
          <Link href="/builder" className="w-full sm:w-auto justify-center bg-primary text-on-primary-container px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold flex items-center gap-2 hover:opacity-90 transition-all active:scale-95">
            Start Building Free
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
          <a href="#features" className="w-full sm:w-auto text-center px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold border border-outline-variant/30 hover:bg-white/5 transition-all">
            View Templates
          </a>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative"
      >
        <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl rounded-full"></div>
        <div className="relative glass-panel rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/20">
          <img alt="Premium 3D AI Resume Builder Dashboard Mockup" className="w-full h-auto opacity-90" src="/hero-image.png" />
          <div className="absolute bottom-6 left-6 right-6 p-4 bg-surface-container-highest/90 backdrop-blur-md rounded-xl border border-white/10 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            </div>
            <div className="flex-1">
              <div className="h-2 w-32 bg-primary/20 rounded-full mb-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary animate-pulse"></div>
              </div>
              <p className="text-[10px] text-outline uppercase tracking-wider">AI is refining your experience section...</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}