"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const EXPERIENCES = [
  {
    role: "BSc MINT+ Data Science & AI",
    company: "UNIVERSITÄT DES SAARLANDES",
    year: "OCT 2025 - PRESENT",
    description: "Pursuing Bachelor of Science in Data Science and AI at Saarbrücken, Germany.",
  },
  {
    role: "VSI MINT+ Preparatory Programme",
    company: "UNIVERSITÄT DES SAARLANDES",
    year: "MAR 2024 - PRESENT",
    description: "Comprehensive preparatory program for studies in STEM fields.",
  },
  {
    role: "Automation in Python",
    company: "GOOGLE (COURSERA)",
    year: "AUG 2022",
    description: "Crash Course on Python Automation. Grade: 92.5%.",
  },
  {
    role: "High School (Class XII)",
    company: "CBSE, AMRITSAR, INDIA",
    year: "2023",
    description: "All India Senior Secondary Examination. Grade: 91.6%. JEE Score: 90.05.",
  },
];

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} className="py-32 px-6 md:px-12 relative max-w-5xl mx-auto min-h-screen">
      <div className="mb-20">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
          Education & Certs
          <span className="text-neon-pink">_</span>
        </h2>
      </div>

      <div className="relative">
        {/* Animated Vertical Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2" />
        <motion.div
          className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-neon-purple to-neon-cyan -translate-x-1/2 origin-top"
          style={{ scaleY: pathLength }}
        />

        {/* Nodes */}
        <div className="flex flex-col gap-24">
          {EXPERIENCES.map((exp, index) => (
            <TimelineNode key={index} experience={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface Experience {
  year: string;
  role: string;
  company: string;
  description: string;
}

function TimelineNode({ experience, index }: { experience: Experience; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <div
      className={`relative flex items-center md:items-start flex-col md:flex-row ${
        isEven ? "md:justify-end md:text-right" : "md:justify-start md:flex-row-reverse"
      } group w-full pl-12 md:pl-0`}
    >
      {/* Node Dot */}
      <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-obsidian border-2 border-neon-cyan rounded-full -translate-x-1/2 translate-y-2 md:translate-y-0 z-10 group-hover:bg-neon-cyan group-hover:scale-150 transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(0,243,255,0.5)]" 
           onClick={() => setIsExpanded(!isExpanded)} 
           title="Click to expand details"
      />

      <div className={`w-full md:w-5/12 ${isEven ? "md:pr-12" : "md:pl-12"}`}>
        <motion.div
          initial={false}
          animate={{ backgroundColor: isExpanded ? "rgba(255,255,255,0.05)" : "transparent" }}
          className="p-6 rounded-xl border border-transparent hover:border-white/10 transition-colors cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span className="text-neon-purple font-mono text-sm tracking-widest block mb-2">
            {experience.year}
          </span>
          <h3 className="text-2xl font-bold mb-1">{experience.role}</h3>
          <h4 className="text-gray-400 font-mono text-xs uppercase tracking-widest mb-4">
            {experience.company}
          </h4>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="text-sm text-gray-300 leading-relaxed pt-2 border-t border-white/10">
                  {experience.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
