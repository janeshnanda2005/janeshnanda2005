"use client";

import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "BankSphere",
    category: "Fintech & Secure Banking",
    impact: "99.9% Transaction Reliability & Real-Time Sync",
    description: "An advanced banking and financial management dashboard engineered for secure transactions, high-speed data processing, and sleek analytics.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    liveUrl: "https://github.com/janeshnanda2005/BankSphere",
    githubUrl: "https://github.com/janeshnanda2005/BankSphere",
  },
  {
    title: "SkillSync AI",
    category: "AI-Powered Talent Matching",
    impact: "Automated Skill Gap Analysis & Smart Recommendations",
    description: "Intelligent recruitment and skill alignment platform leveraging AI models to match technical candidates with ideal project requirements instantly.",
    tags: ["Next.js", "Python", "AI / LLMs", "Tailwind CSS"],
    liveUrl: "https://github.com/janeshnanda2005/skillsyncAI",
    githubUrl: "https://github.com/janeshnanda2005/skillsyncAI",
  },
  {
    title: "Web Privacy & Transparency Extension",
    category: "Browser Security & Compliance",
    impact: "Zero-Latency Cookie & Tracker Inspection",
    description: "A browser extension designed to audit digital footprints, inspect data transparency, and safeguard user privacy across web domains.",
    tags: ["JavaScript", "WebExtensions API", "Security", "Tailwind"],
    liveUrl: "https://github.com/janeshnanda2005",
    githubUrl: "https://github.com/janeshnanda2005",
  },
  {
    title: "Enterprise LLD & Architecture Systems",
    category: "Low-Level Design & Databases",
    impact: "Optimized Database Queries & Distributed Caching",
    description: "Comprehensive repository of scalable low-level design patterns, MongoDB architecture implementations, and optimized concurrency models.",
    tags: ["MongoDB", "System Design", "Node.js", "TypeScript"],
    liveUrl: "https://github.com/janeshnanda2005",
    githubUrl: "https://github.com/janeshnanda2005",
  },
];

export default function Projects() {
  return (
    <section id="work" className="py-28 max-w-7xl mx-auto px-6 md:px-12 border-t border-[#1a1a1a]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="text-xs font-mono text-blue-500 uppercase tracking-widest">Case Studies & Work</span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mt-2">
            Selected Work & Impact
          </h2>
        </div>
        <p className="text-muted text-sm max-w-md mt-4 md:mt-0 font-normal">
          Engineered solutions leading with measurable performance, robust architecture, and immaculate design.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative rounded-3xl bg-[#0b0b0b] border border-[#1e1e1e] p-8 hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-[80px] pointer-events-none group-hover:bg-blue-600/10 transition-colors" />

            <div>
              {/* Category & Impact Pill */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <span className="text-xs font-mono text-muted uppercase tracking-wider bg-[#141414] px-3 py-1 rounded-full border border-[#222222]">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-blue-400 bg-blue-950/40 px-3 py-1 rounded-full border border-blue-900/50">
                  {project.impact}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight group-hover:text-blue-400 transition-colors flex items-center justify-between">
                <span>{project.title}</span>
                <ArrowUpRight className="w-6 h-6 text-muted group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </h3>

              <p className="text-muted text-base leading-relaxed mb-6">
                {project.description}
              </p>
            </div>

            <div>
              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono bg-[#141414] text-muted px-2.5 py-1 rounded-md border border-[#222222]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="pt-6 border-t border-[#181818] flex items-center gap-4">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white bg-[#161616] hover:bg-blue-600 px-4 py-2 rounded-full border border-[#262626] transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Repository</span>
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>Source Code</span>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
