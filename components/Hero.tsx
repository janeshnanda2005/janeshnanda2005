"use client";

import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Terminal, Sparkles } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center max-w-7xl mx-auto px-6 md:px-12">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-8 flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] border border-[#222222] text-xs font-mono text-muted uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>Digital Product Engineering & Systems Collective</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08]"
          >
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-600">precision</span> systems & high-impact digital products.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg sm:text-xl text-muted max-w-2xl font-normal leading-relaxed"
          >
            Led by Janesh Nanda. We blend rigorous software architecture, AI-driven automation, and minimalist design to build scalable, production-grade applications that perform at elite standards.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#work"
              className="px-6 py-3.5 rounded-full bg-blue-600 text-white font-medium text-sm tracking-wide uppercase shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition-all flex items-center gap-2 group"
            >
              <span>Explore Selected Work</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="https://github.com/janeshnanda2005"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-[#111111] hover:bg-[#1a1a1a] text-white font-medium text-sm tracking-wide uppercase border border-[#222222] transition-all flex items-center gap-2"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Profile</span>
            </a>
          </motion.div>
        </div>

        {/* Right side: Studio Card / Avatar Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-4"
        >
          <div className="relative rounded-2xl bg-[#0f0f0f] border border-[#222222] p-6 shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent pointer-events-none" />
            
            <div className="flex items-center gap-4 mb-6">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#1a1a1a] border border-[#333333]">
                <Image
                  src="/avatar.png"
                  alt="Janesh Nanda"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="text-white font-semibold text-base">Janesh Nanda</h3>
                <p className="text-xs font-mono text-muted">Full-Stack Architect</p>
                <div className="flex items-center gap-1.5 mt-1 text-[11px] font-mono text-blue-400">
                  <Terminal className="w-3 h-3" />
                  <span>Bathinda, Punjab, India</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 py-4 border-t border-[#1e1e1e] text-xs font-mono">
              <div className="flex justify-between items-center text-muted">
                <span>Core Focus</span>
                <span className="text-white">Next.js & AI Systems</span>
              </div>
              <div className="flex justify-between items-center text-muted">
                <span>Architecture</span>
                <span className="text-white">Distributed & Scalable</span>
              </div>
              <div className="flex justify-between items-center text-muted">
                <span>Code Standards</span>
                <span className="text-white">Type-Safe & Modular</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1e1e1e] flex items-center justify-between text-xs text-muted">
              <span>Status: Active & Shipping</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quantified Metrics Row */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-[#1a1a1a]"
      >
        <div className="space-y-1">
          <div className="text-3xl sm:text-4xl font-bold text-white font-mono">15+</div>
          <p className="text-xs font-mono text-muted uppercase tracking-wider">Production Systems</p>
        </div>
        <div className="space-y-1">
          <div className="text-3xl sm:text-4xl font-bold text-white font-mono">99.9%</div>
          <p className="text-xs font-mono text-muted uppercase tracking-wider">Reliability & Uptime</p>
        </div>
        <div className="space-y-1">
          <div className="text-3xl sm:text-4xl font-bold text-white font-mono">100%</div>
          <p className="text-xs font-mono text-muted uppercase tracking-wider">Type-Safe Codebase</p>
        </div>
        <div className="space-y-1">
          <div className="text-3xl sm:text-4xl font-bold text-white font-mono">4+</div>
          <p className="text-xs font-mono text-muted uppercase tracking-wider">Core Disciplines</p>
        </div>
      </motion.div>
    </section>
  );
}
