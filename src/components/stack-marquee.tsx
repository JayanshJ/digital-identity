"use client";

import { motion } from "framer-motion";

const TECH_STACK = [
  "JAVA",
  "PYTHON",
  "C++",
  "C#",
  "MATLAB",
  "SQL",
  "FLUTTER",
  "UNITY ENGINE",
  "UNREAL ENGINE",
  "KALI LINUX",
  "DATA SCIENCE",
];

export function StackMarquee() {
  // We duplicate the array to create a seamless infinite loop
  const duplicatedTech = [...TECH_STACK, ...TECH_STACK];

  return (
    <section className="py-24 overflow-hidden bg-obsidian border-y border-glass-border relative">
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-transparent to-obsidian z-10 pointer-events-none" />
      
      <div className="flex">
        <motion.div
          className="flex whitespace-nowrap gap-16 px-8"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            ease: "linear",
            duration: 25,
            repeat: Infinity,
          }}
        >
          {duplicatedTech.map((tech, i) => (
            <div
              key={i}
              className="flex items-center text-4xl md:text-6xl font-black italic tracking-widest text-transparent style-stroke"
              style={{
                WebkitTextStroke: "1px rgba(255, 255, 255, 0.2)",
              }}
            >
              {tech}
              <span className="text-neon-cyan/50 ml-16 not-italic font-mono text-xl">
                {"//"}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
