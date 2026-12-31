"use client";

import { motion } from 'framer-motion';
import { Compass, Cpu, Layers, Zap } from 'lucide-react';

const disciplines = [
  {
    number: "01",
    title: "Strategy & Architecture",
    description: "Defining robust system requirements, scalable database schemas, and clean architectural blueprints before writing code.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Design & Clarity",
    description: "Crafting minimalist interfaces, intuitive user flows, and immaculate typography inspired by world-class digital standards.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Full-Stack Engineering",
    description: "Building ultra-fast Next.js apps, resilient Python backends, and seamless API integrations with zero compromise on quality.",
    icon: Cpu,
  },
  {
    number: "04",
    title: "AI & Automation",
    description: "Integrating LLMs, Model Context Protocol (MCP) servers, and intelligent automation workflows to supercharge user workflows.",
    icon: Zap,
  },
];

export default function Disciplines() {
  return (
    <section id="disciplines" className="py-28 max-w-7xl mx-auto px-6 md:px-12 border-t border-[#1a1a1a]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="text-xs font-mono text-blue-500 uppercase tracking-widest">Capabilities</span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mt-2">
            Four disciplines. One standard.
          </h2>
        </div>
        <p className="text-muted text-sm max-w-md mt-4 md:mt-0 font-normal">
          An integrated approach combining technical depth, modern web tooling, and meticulous design execution.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {disciplines.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl bg-[#0b0b0b] border border-[#1e1e1e] p-8 hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 p-6 font-mono text-xs text-[#333333] group-hover:text-blue-500/50 transition-colors">
                {item.number}
              </div>

              <div>
                <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#262626] flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#181818] flex items-center text-xs font-mono text-muted group-hover:text-white transition-colors">
                <span>Execution Standard</span>
                <span className="ml-auto text-blue-500">✦</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
