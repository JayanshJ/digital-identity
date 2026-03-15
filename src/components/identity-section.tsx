"use client";

import { motion, Variants } from "framer-motion";

export function IdentitySection() {
  // Simple staggered reveal animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center py-20 px-6 md:px-12 relative">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-8"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-6xl md:text-[8rem] leading-none font-black tracking-tighter uppercase"
          >
            Jayansh<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-pink">
              Jain
            </span>
          </motion.h2>

          <motion.div variants={itemVariants} className="max-w-2xl mt-8">
            <p className="text-xl md:text-3xl text-gray-400 font-light leading-relaxed mb-10">
              B.Sc. Data Science and AI student at Universität des Saarlandes. 
              I build scalable software, explore AI research, and occasionally tinker with game engines.
            </p>
            <a href="/CV.pdf" target="_blank" rel="noopener noreferrer">
              <button className="px-8 py-4 rounded-full border border-white/20 hover:border-neon-cyan hover:text-neon-cyan text-sm font-mono uppercase tracking-widest transition-colors bg-white/5 backdrop-blur-sm">
                View Curriculum Vitae
              </button>
            </a>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Decorative vertical line */}
      <div className="absolute top-0 right-10 md:right-24 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-glass-border to-transparent hidden md:block"></div>
    </section>
  );
}
