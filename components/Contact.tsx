"use client";

import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Github, Linkedin, Terminal } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-28 max-w-7xl mx-auto px-6 md:px-12 border-t border-[#1a1a1a]">
      <div className="rounded-3xl bg-gradient-to-br from-[#0d0d0d] via-[#090909] to-[#040404] border border-[#222222] p-8 sm:p-16 relative overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-2xl">
          <span className="text-xs font-mono text-blue-500 uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mt-3 mb-6">
            Let's build something exceptional together.
          </h2>
          <p className="text-muted text-base sm:text-lg leading-relaxed">
            Have a project in mind, an engineering challenge to solve, or an opportunity to discuss? Let's initiate a conversation.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col gap-4 w-full md:w-auto">
          <a
            href="mailto:janeshnanda2005@gmail.com"
            className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm tracking-wide uppercase transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-3 group"
          >
            <Mail className="w-4 h-4" />
            <span>Send Email</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
          <a
            href="https://github.com/janeshnanda2005"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full bg-[#141414] hover:bg-[#1a1a1a] text-white font-medium text-sm tracking-wide uppercase border border-[#262626] transition-all flex items-center justify-center gap-3"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Profile</span>
          </a>
        </div>
      </div>

      {/* Footer info */}
      <div className="mt-20 pt-8 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <span>Janesh Nanda • Systems & Product Engineering</span>
        </div>
        <div>
          <span>Designed & Engineered with Next.js, Tailwind & Motion</span>
        </div>
      </div>
    </section>
  );
}
