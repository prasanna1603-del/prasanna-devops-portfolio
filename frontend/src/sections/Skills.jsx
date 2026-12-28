import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cloud, Terminal, Activity, GitBranch, Brain } from "lucide-react";
import SectionHeading, { Reveal, ease } from "../components/SectionHeading";
import TechIcon from "../components/TechIcon";
import { skillCategories } from "../data/skills";

const catIcons = { cloud: Cloud, terminal: Terminal, activity: Activity, gitbranch: GitBranch, brain: Brain };

export default function Skills() {
  const [tab, setTab] = useState("aws");
  const category = skillCategories.find((c) => c.id === tab);

  return (
    <section id="skills" data-testid="skills-section" className="relative py-24 sm:py-28 bg-deep/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeading
          eyebrow="TECHNICAL SKILLS"
          title="A hands-on toolkit for cloud infrastructure and automation."
          description="Practical exposure built through my DevOps Engineer internship at Athena Solutions, cloud training, and hands-on projects."
          testid="skills-heading"
        />

        <Reveal>
          <div className="flex flex-wrap justify-center gap-2.5 mb-12" data-testid="skills-category-tabs">
            {skillCategories.map((c) => {
              const Icon = catIcons[c.icon];
              const isActive = tab === c.id;
              return (
                <button
                  key={c.id}
                  data-testid={`skills-tab-${c.id}`}
                  onClick={() => setTab(c.id)}
                  className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase transition-all duration-300 border ${
                    isActive
                      ? "text-white border-neon/60 bg-neon/10 shadow-glow-cyan"
                      : "text-mist border-white/10 hover:border-neon/30 hover:text-white"
                  }`}
                >
                  <Icon size={14} style={{ color: isActive ? c.accent : undefined }} />
                  {c.title}
                </button>
              );
            })}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            data-testid={`skills-panel-${tab}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease }}
            className="max-w-5xl mx-auto"
          >
            {category.id === "ai" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <h3 className="font-mono text-xs tracking-[0.25em] text-neon mb-5">AI TOOLS</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {category.tools.map((s) => (
                      <SkillCard key={s.name} item={s} accent={category.accent} />
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-mono text-xs tracking-[0.25em] text-viol mb-5">AI CONCEPTS</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {category.concepts.map((s) => (
                      <SkillCard key={s.name} item={s} accent={category.accent} />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className={`grid grid-cols-2 sm:grid-cols-3 gap-4 ${category.items.length > 8 ? "lg:grid-cols-4" : "lg:grid-cols-4"}`}>
                {category.items.map((s) => (
                  <SkillCard key={s.name} item={s} accent={category.accent} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function SkillCard({ item, accent }) {
  return (
    <div
      data-testid={`skill-card-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
      className="glass rounded-xl p-4 sm:p-5 flex items-center gap-3.5 hover:-translate-y-1 hover:shadow-glow-cyan transition-all duration-500 group"
    >
      <span
        className="shrink-0 p-2.5 rounded-lg border border-white/10 bg-ink/60 text-xl transition-all duration-300 group-hover:scale-110"
        style={{ color: accent }}
      >
        <TechIcon icon={item.icon} size={22} />
      </span>
      <span className="text-sm font-medium text-white/90 leading-tight">{item.name}</span>
    </div>
  );
}
