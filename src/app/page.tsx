import { HeroSection } from "@/components/hero-section";
import { IdentitySection } from "@/components/identity-section";
import { StackMarquee } from "@/components/stack-marquee";
import { ProofOfWork } from "@/components/proof-of-work";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { ConnectSection } from "@/components/connect-section";

export default function Home() {
  return (
    <main className="flex flex-col w-full selection:bg-neon-cyan selection:text-obsidian blur-0">
      <HeroSection />
      
      {/* Spacer to give breathing room after hero */}
      <div className="h-32 md:h-64 bg-transparent w-full" />
      
      <IdentitySection />
      <StackMarquee />
      <ProofOfWork />
      <ExperienceTimeline />
      <ConnectSection />
      
      <footer className="py-8 text-center text-xs font-mono text-gray-500 tracking-widest border-t border-white/5 bg-obsidian z-10 relative">
        <p>© {new Date().getFullYear()} JAYANSH JAIN. SYSTEM OPTIMIZED.</p>
      </footer>
    </main>
  );
}
