import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Building2 } from "lucide-react";
import SectionHeading, { Reveal, ease } from "../components/SectionHeading";
import { experiences } from "../data/experience";

export default function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <section id="experience" data-testid="experience-section" className="relative py-24 sm:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <SectionHeading
          eyebrow="PROFESSIONAL EXPERIENCE"
          title="Hands-on DevOps internship at Athena Solutions."
          description="DevOps Engineer Intern (Jan 2026 – Mar 2026) — assisting senior engineers with AWS, Linux, Docker, Jenkins, Git, and CloudWatch."
          testid="experience-heading"
        />

        <div className="relative" data-testid="experience-timeline">
          <div
            className={`absolute top-0 bottom-0 w-px bg-gradient-to-b from-neon/60 via-viol/40 to-transparent ${
              experiences.length > 1 ? "left-[15px] sm:left-1/2 sm:-translate-x-1/2" : "left-[15px]"
            }`}
          />

          <div className="space-y-14">
            {experiences.map((exp, i) => {
              const isOpen = open === i;
              const isSingle = experiences.length === 1;
              const alignRight = !isSingle && i % 2 === 1;
              return (
                <Reveal key={exp.role} delay={0.05 * i}>
                  <div className={`relative flex ${isSingle ? "justify-start" : alignRight ? "sm:justify-end" : "sm:justify-start"}`}>
                    <span
                      className={`absolute top-7 z-10 ${
                        isSingle ? "left-[9px]" : "left-[9px] sm:left-1/2 sm:-translate-x-1/2"
                      }`}
                    >
                      <span className="block h-3.5 w-3.5 rounded-full bg-neon border-2 border-ink shadow-glow-cyan" />
                      <span className="absolute inset-0 rounded-full bg-neon/50 animate-pulseRing" />
                    </span>

                    <div
                      data-testid={`experience-card-${i}`}
                      className={`glass rounded-2xl transition-all duration-500 ${
                        isSingle ? "w-[calc(100%-2.5rem)] ml-10" : "w-[calc(100%-2.5rem)] sm:w-[calc(50%-2.5rem)] ml-10 sm:ml-0"
                      } ${
                        isOpen ? "border-neon/40 shadow-glow-cyan" : "hover:border-neon/25"
                      }`}
                    >
                      <div className="p-6 sm:p-7">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="font-mono text-[11px] tracking-[0.2em] text-neon flex items-center gap-2 mb-2" data-testid={`experience-duration-${i}`}>
                              {exp.duration}
                            </p>
                            <h3 className="font-display text-xl font-bold tracking-tight" data-testid={`experience-role-${i}`}>
                              {exp.role}
                            </h3>
                            <p className="mt-1.5 text-sm text-mist flex items-center gap-2" data-testid={`experience-company-${i}`}>
                              <Building2 size={14} className="text-viol" /> {exp.company}
                            </p>
                          </div>
                          <button
                            data-testid={`experience-expand-button-${i}`}
                            onClick={() => setOpen(isOpen ? -1 : i)}
                            aria-expanded={isOpen}
                            aria-label={isOpen ? "Collapse responsibilities" : "Expand responsibilities"}
                            className="shrink-0 p-2.5 rounded-full border border-neon/25 text-neon hover:bg-neon/10 transition-colors"
                          >
                            <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.35, ease }}>
                              <ChevronDown size={16} />
                            </motion.span>
                          </button>
                        </div>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.45, ease }}
                              className="overflow-hidden"
                              data-testid={`experience-responsibilities-${i}`}
                            >
                              <div className="pt-5 mt-5 border-t border-neon/10 space-y-3.5">
                                {exp.responsibilities.map((r, j) => (
                                  <li key={j} className="flex gap-3 text-sm text-mist leading-relaxed list-none">
                                    <span className="font-mono text-[10px] text-neon mt-1 shrink-0">{String(j + 1).padStart(2, "0")}</span>
                                    {r}
                                  </li>
                                ))}
                              </div>
                            </motion.ul>
                          )}
                        </AnimatePresence>

                        {!isOpen && (
                          <p className="mt-4 font-mono text-[11px] text-mist/60 tracking-wide">
                            + {exp.responsibilities.length} responsibilities — click to expand
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
