"use client";

import { motion } from 'framer-motion';
import { CheckCircle2, Code2, Cpu, ShieldCheck, Zap } from 'lucide-react';

const highlights = [
  "End-to-end full-stack software architecture and deployment",
  "High-performance Next.js and React applications with optimal Core Web Vitals",
  "AI integration, LangChain, LLMs, and Model Context Protocol (MCP)",
  "Rigorous type safety with TypeScript and clean backend Python pipelines",
  "Modern UI/UX craftsmanship inspired by elite digital studios",
];

export default function About() {
  return (
    <section id="about" className="py-28 max-w-7xl mx-auto px-6 md:px-12 border-t border-[#1a1a1a]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs font-mono text-blue-500 uppercase tracking-widest">Studio Background</span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Engineering rigor meets meticulous design.
          </h2>
          <p className="text-muted text-base sm:text-lg leading-relaxed">
            Based in Bathinda, Punjab, India, I operate as an independent engineering collective and full-stack architect. My work bridges the gap between complex algorithmic infrastructure and pristine, human-centered digital experiences.
          </p>
          <p className="text-muted text-base sm:text-lg leading-relaxed">
            Whether scaling fintech platforms, developing AI-powered recruitment tools, or engineering high-speed web apps, every line of code is written with scalability, security, and performance in mind.
          </p>

          <div className="space-y-3 pt-4">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-3 text-sm text-foreground font-medium"
              >
                <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right side: Tech Stack Grid */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl bg-[#0b0b0b] border border-[#1e1e1e] p-8 space-y-6">
            <div className="flex items-center justify-between pb-6 border-b border-[#181818]">
              <span className="text-xs font-mono uppercase tracking-wider text-muted">Core Technology Stack</span>
              <span className="text-xs font-mono text-blue-400">Production Ready</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { name: "Next.js 15", category: "Framework" },
                { name: "TypeScript", category: "Language" },
                { name: "Tailwind CSS", category: "Styling" },
                { name: "Python", category: "Backend/AI" },
                { name: "PostgreSQL", category: "Database" },
                { name: "MongoDB", category: "NoSQL" },
                { name: "Node.js", category: "Runtime" },
                { name: "Framer Motion", category: "Animation" },
                { name: "Git & CI/CD", category: "DevOps" },
              ].map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-xl bg-[#141414] border border-[#222222] p-4 flex flex-col justify-between hover:border-blue-500/50 transition-colors"
                >
                  <span className="text-sm font-semibold text-white mb-1">{tech.name}</span>
                  <span className="text-[11px] font-mono text-muted">{tech.category}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-[#181818] flex items-center justify-between text-xs font-mono text-muted">
              <span>Continuous Learning & Mastery</span>
              <span className="text-white">Always Evolving</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
