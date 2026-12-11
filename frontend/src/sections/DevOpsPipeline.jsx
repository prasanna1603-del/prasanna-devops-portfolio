import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading, { Reveal, ease } from "../components/SectionHeading";
import TechIcon from "../components/TechIcon";
import { pipelineStages } from "../data/pipeline";

export default function DevOpsPipeline() {
  const [selected, setSelected] = useState(pipelineStages[0]);

  return (
    <section id="workflow" data-testid="workflow-section" className="relative py-24 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeading
          eyebrow="DEVOPS WORKFLOW"
          title="How CI/CD automation works — from commit to cloud."
          description="This is the exact flow I work with: code is pushed to GitHub, Jenkins runs the pipeline, Docker packages the services, and the application lands on AWS EC2. Click any stage to see what happens."
          testid="workflow-heading"
        />

        <Reveal>
          <div className="relative max-w-6xl mx-auto" data-testid="workflow-pipeline">
            <div className="hidden lg:block absolute top-[52px] left-[7%] right-[7%] h-px bg-gradient-to-r from-neon/50 via-viol/40 to-mint/50" />
            <div className="hidden lg:block absolute top-[52px] left-[7%] right-[7%] h-px overflow-hidden">
              <motion.span
                className="absolute top-[-3px] h-[7px] w-[7px] rounded-full bg-mint shadow-glow-mint"
                animate={{ left: ["0%", "100%"] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "linear" }}
                data-testid="workflow-data-packet"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-7 gap-3 lg:gap-2">
              {pipelineStages.map((stage, i) => {
                const isActive = selected.id === stage.id;
                return (
                  <div key={stage.id} className="relative flex lg:flex-col items-center lg:gap-0 gap-4 flex-row lg:text-center">
                    <div className="hidden lg:flex items-center justify-center font-mono text-[10px] text-mist/60 mb-2">
                      STAGE {String(i + 1).padStart(2, "0")}
                    </div>
                    <button
                      data-testid="workflow-stage-node"
                      onClick={() => setSelected(stage)}
                      aria-label={`Stage ${i + 1}: ${stage.label}`}
                      className={`relative z-10 shrink-0 p-4 rounded-2xl border backdrop-blur-md transition-all duration-500 ${
                        isActive
                          ? "scale-110 shadow-glow-cyan border-neon/60 bg-panel"
                          : "border-white/10 bg-deep/80 hover:border-neon/40 hover:scale-105"
                      }`}
                    >
                      <span style={{ color: stage.color }}>
                        <TechIcon icon={stage.icon} size={22} />
                      </span>
                      {isActive && <span className="absolute inset-0 rounded-2xl bg-neon/10 animate-pulse" />}
                    </button>
                    <div className="lg:mt-3">
                      <p className={`text-xs sm:text-sm font-medium transition-colors duration-300 ${isActive ? "text-white" : "text-mist"}`}>
                        <span className="lg:hidden font-mono text-[10px] text-neon mr-2">{String(i + 1).padStart(2, "0")}</span>
                        {stage.label}
                      </p>
                    </div>
                    {i < pipelineStages.length - 1 && (
                      <div className="lg:hidden flex-1 h-px bg-gradient-to-r from-neon/40 to-viol/30 relative overflow-hidden mx-2">
                        <motion.span
                          className="absolute top-[-2px] h-[5px] w-[5px] rounded-full bg-mint"
                          animate={{ left: ["0%", "100%"], opacity: [0, 1, 0] }}
                          transition={{ repeat: Infinity, duration: 1.4, delay: i * 0.2, ease: "linear" }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease }}
            data-testid="workflow-explanation-panel"
            className="max-w-3xl mx-auto mt-12 glass rounded-2xl p-7 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="p-2.5 rounded-lg bg-ink/70 border border-neon/20" style={{ color: selected.color }}>
                <TechIcon icon={selected.icon} size={18} />
              </span>
              <h3 className="font-display text-lg font-bold tracking-tight" data-testid="workflow-stage-title">
                {selected.label}
              </h3>
            </div>
            <p className="text-mist text-[15px] leading-relaxed mb-5" data-testid="workflow-stage-explanation">
              {selected.explanation}
            </p>
            <div className="rounded-xl bg-ink/90 border border-neon/15 p-4 font-mono text-xs sm:text-[13px]" data-testid="workflow-stage-log">
              <div className="flex gap-1.5 mb-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              </div>
              <p className="text-mint/90">{selected.log}</p>
              <p className="text-mist/60 mt-2">$ <span className="animate-blink">▊</span></p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
