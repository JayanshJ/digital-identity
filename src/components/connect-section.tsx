"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "./magnetic-button";
import { Copy, Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";

export function ConnectSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("jayanshjain6@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="min-h-screen py-32 px-6 flex items-center justify-center relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-neon-cyan/5 blur-[100px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, type: "spring" }}
        className="w-full max-w-4xl glass-panel rounded-3xl p-8 md:p-16 relative z-10 overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-neon-cyan/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="flex flex-col md:flex-row gap-12 md:gap-24 relative z-10">
          <div className="flex-1">
            <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-500">
              Let&apos;s talk
            </h3>
            <p className="text-gray-400 font-mono leading-relaxed mb-10 max-w-sm">
              Open to new opportunities in Data Science, AI, and Software Engineering.
            </p>

            <div className="flex gap-4">
              <a href="https://github.com/JayanshJ" target="_blank" rel="noreferrer">
                <MagneticButton className="w-14 h-14 flex items-center justify-center rounded-full border border-white/10 hover:border-white/30 bg-white/5 backdrop-blur-md">
                  <Github className="w-5 h-5 text-white/70" />
                </MagneticButton>
              </a>
              <a href="https://linkedin.com/in/jayansh-jain-90626b217" target="_blank" rel="noreferrer">
                <MagneticButton className="w-14 h-14 flex items-center justify-center rounded-full border border-white/10 hover:border-white/30 bg-white/5 backdrop-blur-md">
                  <Linkedin className="w-5 h-5 text-white/70" />
                </MagneticButton>
              </a>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-end">
            <div className="bg-obsidian/50 p-6 rounded-2xl border border-white/5 mb-6">
              <span className="text-xs font-mono text-neon-cyan uppercase tracking-widest block mb-1">
                Email
              </span>
              <div className="flex items-center justify-between">
                <span className="text-lg md:text-xl font-mono truncate">jayanshjain6@gmail.com</span>
                <button
                  onClick={copyEmail}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors group relative"
                  aria-label="Copy Email"
                >
                  <Copy className="w-4 h-4 text-white/50 group-hover:text-white" />
                  {copied && (
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-neon-cyan text-obsidian text-xs font-mono py-1 px-2 rounded">
                      Copied!
                    </span>
                  )}
                </button>
              </div>
            </div>

            <a href="mailto:jayanshjain6@gmail.com" className="w-full block mt-6">
              <MagneticButton className="w-full py-6 rounded-2xl bg-white text-obsidian font-black uppercase tracking-widest text-lg hover:bg-neon-cyan transition-colors">
                <span className="flex items-center justify-center w-full gap-2">
                  <Mail className="w-5 h-5" />
                  Say Hello
                </span>
              </MagneticButton>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
