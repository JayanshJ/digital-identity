"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "./magnetic-button";

const PROJECTS = [
  {
    title: "Worldstate OSINT",
    category: "OSINT Intelligence (TypeScript)",
    imageColor: "from-blue-500/10 to-transparent",
    year: "2025-2026",
    link: "https://github.com/JayanshJ/worldstate-osint",
  },
  {
    title: "Minimal Launcher",
    category: "Android Native (HTML/JS)",
    imageColor: "from-purple-500/10 to-transparent",
    year: "2025-2026",
    link: "https://github.com/JayanshJ/my-minimal-launcher",
  },
  {
    title: "Arbitrage Algo",
    category: "Financial Systems (Python)",
    imageColor: "from-emerald-500/10 to-transparent",
    year: "2025-2026",
    link: "https://github.com/JayanshJ/Arbitrage",
  },
  {
    title: "Portfolio Source",
    category: "Next.js",
    imageColor: "from-pink-500/10 to-transparent",
    year: "2025-2026",
    link: "https://github.com/JayanshJ",
  },
];

export function ProofOfWork() {
  return (
    <section className="py-32 bg-obsidian relative z-10 w-full">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="mb-16">
          <p className="text-3xl md:text-5xl font-black uppercase">Projects</p>
        </div>

        <div className="flex flex-col border-t border-white/10">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col md:flex-row md:items-center justify-between py-10 border-b border-white/10 hover:bg-white/[0.02] transition-colors -mx-6 px-6 relative overflow-hidden"
            >
              {/* Subtle hover gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-r ${project.imageColor} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none -z-10`} />

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-6">
                  <span className="font-mono text-neon-cyan text-sm">0{index + 1}</span>
                  <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/50 transition-all">
                    {project.title}
                  </h3>
                </div>
                <span className="font-mono text-sm text-gray-400 uppercase tracking-widest pl-10 md:pl-11">
                  {project.category}
                </span>
              </div>
              
              <div className="flex items-center justify-between md:justify-end gap-6 mt-8 md:mt-0 pl-10 md:pl-0">
                <span className="font-mono text-xs text-white/50 bg-white/5 px-4 py-2 rounded-full">
                  {project.year}
                </span>
                <a href={project.link} target="_blank" rel="noreferrer">
                  <MagneticButton className="border border-white/20 rounded-full px-6 py-3 text-xs font-mono uppercase tracking-widest hover:bg-neon-cyan hover:text-obsidian hover:border-transparent transition-colors">
                    View Repo
                  </MagneticButton>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
