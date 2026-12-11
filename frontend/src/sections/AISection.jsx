import { Brain, Sparkles, Terminal, Code2, Bug, Bot } from "lucide-react";
import SectionHeading, { Reveal } from "../components/SectionHeading";
import TechIcon from "../components/TechIcon";
import { skillCategories } from "../data/skills";

const conceptIcons = { brain: Brain, terminal: Terminal, code: Code2, bug: Bug };

export default function AISection() {
  const ai = skillCategories.find((c) => c.id === "ai");

  return (
    <section id="ai" data-testid="ai-section" className="relative py-24 sm:py-28 bg-deep/40 overflow-hidden">
      <div className="absolute top-1/3 -left-24 h-72 w-72 rounded-full bg-viol/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-24 h-72 w-72 rounded-full bg-neon/10 blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative">
        <SectionHeading
          eyebrow="AI & GENERATIVE AI"
          title="Exploring AI-Powered Engineering"
          description="Modern AI tools woven into day-to-day engineering — from code assistance to faster troubleshooting."
          testid="ai-heading"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {ai.tools.map((t, i) => (
            <Reveal key={t.name} delay={0.07 * i} className="h-full">
              <div
                data-testid={`ai-tool-card-${i}`}
                className="glass rounded-2xl p-6 h-full flex flex-col items-start gap-4 hover:-translate-y-1.5 hover:shadow-glow-violet hover:border-viol/40 transition-all duration-500 group animate-floaty"
                style={{ animationDelay: `${i * 0.7}s` }}
              >
                <span className="p-3 rounded-xl bg-ink/80 border border-viol/25 text-viol group-hover:scale-110 transition-transform duration-300">
                  <TechIcon icon={t.icon} fallback={Bot} size={24} />
                </span>
                <div>
                  <h3 className="font-display font-bold tracking-tight" data-testid={`ai-tool-name-${i}`}>{t.name}</h3>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-mist/70 mt-1.5">AI TOOL // IN USE</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ai.concepts.map((c, i) => {
            const Icon = conceptIcons[c.icon] || Sparkles;
            return (
              <Reveal key={c.name} delay={0.07 * i} className="h-full">
                <div
                  data-testid={`ai-concept-card-${i}`}
                  className="rounded-2xl p-6 border border-neon/15 bg-panel/60 hover:border-mint/40 hover:shadow-glow-mint transition-all duration-500 h-full flex items-center gap-4 group"
                >
                  <span className="shrink-0 p-2.5 rounded-lg bg-ink/80 border border-mint/25 text-mint group-hover:rotate-12 transition-transform duration-300">
                    <Icon size={18} />
                  </span>
                  <p className="text-sm font-medium text-white/90 leading-snug">{c.name}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
