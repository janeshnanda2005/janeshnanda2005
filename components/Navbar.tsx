"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060606]/80 backdrop-blur-md border-b border-[#222222] py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center font-mono font-bold text-white text-sm tracking-wider shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            JN
          </div>
          <div className="flex flex-col">
            <span className="font-semibold tracking-tight text-white flex items-center gap-2">
              Janesh Nanda
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="Available for projects" />
            </span>
            <span className="text-xs text-muted font-mono tracking-wider uppercase">Engineering Collective</span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          <Link href="#work" className="hover:text-white transition-colors">
            Work
          </Link>
          <Link href="#disciplines" className="hover:text-white transition-colors">
            Disciplines
          </Link>
          <Link href="#about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link href="#contact" className="hover:text-white transition-colors">
            Contact
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="mailto:janeshnanda2005@gmail.com"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-medium text-xs tracking-wide uppercase hover:bg-blue-600 hover:text-white transition-all shadow-sm group"
          >
            <span>Initiate Contact</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-muted hover:text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden absolute top-full left-0 right-0 bg-[#0a0a0a] border-b border-[#222222] px-6 py-6 flex flex-col gap-4 shadow-2xl"
        >
          <Link
            href="#work"
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-medium text-muted hover:text-white py-2 border-b border-[#1a1a1a]"
          >
            Work
          </Link>
          <Link
            href="#disciplines"
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-medium text-muted hover:text-white py-2 border-b border-[#1a1a1a]"
          >
            Disciplines
          </Link>
          <Link
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-medium text-muted hover:text-white py-2 border-b border-[#1a1a1a]"
          >
            About
          </Link>
          <Link
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-medium text-muted hover:text-white py-2"
          >
            Contact
          </Link>
          <a
            href="mailto:janeshnanda2005@gmail.com"
            className="mt-2 w-full py-3 rounded-full bg-blue-600 text-white font-medium text-center text-sm tracking-wide uppercase shadow-lg shadow-blue-600/30"
          >
            Initiate Contact
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
