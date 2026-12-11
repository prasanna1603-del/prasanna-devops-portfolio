import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading, { Reveal, ease } from "../components/SectionHeading";
import TechIcon from "../components/TechIcon";
import { awsComponents, connections } from "../data/pipeline";

export default function CloudArchitecture() {
  const [selected, setSelected] = useState(awsComponents.find((c) => c.id === "ec2"));

  return (
    <section id="architecture" data-testid="architecture-section" className="relative py-24 sm:py-28 bg-deep/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeading
          eyebrow="AWS CLOUD ARCHITECTURE"
          title="A typical scalable architecture on AWS — click any component to inspect it."
          description="Traffic enters through CloudFront, the load balancer spreads it across EC2 instances that scale automatically, RDS holds the data, and IAM plus CloudWatch keep it secure and observable."
          testid="architecture-heading"
        />

        <Reveal>
          <div className="relative rounded-3xl glass p-4 sm:p-8 overflow-hidden max-w-6xl mx-auto" data-testid="architecture-diagram">
            <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(0,212,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.4)_1px,transparent_1px)] bg-[size:32px_32px]" />
            <span className="absolute top-4 left-6 font-mono text-[10px] tracking-[0.3em] text-neon/80" data-testid="architecture-aws-label">
              ⌁ AWS CLOUD — SINGLE REGION
            </span>
            <span className="absolute hidden md:block font-mono text-[10px] tracking-[0.2em] text-viol/90" style={{ left: "39%", top: "9.5%" }}>
              VPC
            </span>

            <div className="relative hidden md:block" style={{ aspectRatio: "16/9" }}>
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 56.25" preserveAspectRatio="none" aria-hidden="true">
                <rect x="38" y="4.5" width="50" height="21" rx="1.6" fill="none" stroke="#8B5CF655" strokeWidth="0.22" strokeDasharray="1.4 1.1" />
                {connections.map((c, i) => {
                  const a = awsComponents.find((n) => n.id === c.from);
                  const b = awsComponents.find((n) => n.id === c.to);
                  if (!a || !b) return null;
                  const yScale = 0.5625;
                  return (
                    <line
                      key={i}
                      x1={a.x} y1={a.y * yScale} x2={b.x} y2={b.y * yScale}
                      stroke={c.dashed ? "#00FFA366" : "#00D4FF88"}
                      strokeWidth="0.22"
                      strokeDasharray={c.dashed ? "1 1" : "2 1.4"}
                      className="animate-dashmove"
                    />
                  );
                })}
              </svg>

              {awsComponents.map((c) => {
                const isActive = selected?.id === c.id;
                return (
                  <button
                    key={c.id}
                    data-testid={`architecture-node-${c.id}`}
                    onClick={() => setSelected(c)}
                    style={{ left: `${c.x}%`, top: `${c.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-3.5 py-2.5 rounded-xl border backdrop-blur-md transition-all duration-300 ${
                      isActive
                        ? "border-neon/70 bg-panel shadow-glow-cyan scale-110"
                        : "border-white/12 bg-deep/85 hover:border-neon/40 hover:scale-105"
                    }`}
                    aria-label={`Inspect ${c.name}`}
                  >
                    <span className={isActive ? "text-neon" : "text-mist"}>
                      <TechIcon icon={c.icon} size={16} />
                    </span>
                    <span className={`text-xs font-medium whitespace-nowrap ${isActive ? "text-white" : "text-white/80"}`}>{c.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:hidden gap-3 relative">
              {awsComponents.map((c) => (
                <button
                  key={c.id}
                  data-testid={`architecture-node-mobile-${c.id}`}
                  onClick={() => setSelected(c)}
                  className={`flex items-center gap-2.5 px-4 py-3.5 rounded-xl border transition-all duration-300 ${
                    selected?.id === c.id ? "border-neon/70 bg-panel shadow-glow-cyan" : "border-white/12 bg-deep/85"
                  }`}
                >
                  <span className="text-neon"><TechIcon icon={c.icon} size={17} /></span>
                  <span className="text-xs font-medium text-white/90 text-left">{c.name}</span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected?.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease }}
            data-testid="architecture-inspect-card"
            className="max-w-3xl mx-auto mt-8 glass rounded-2xl p-6 sm:p-7 flex gap-5 items-start"
          >
            <span className="shrink-0 p-3 rounded-xl bg-ink/80 border border-neon/20 text-neon">
              <TechIcon icon={selected?.icon} size={20} />
            </span>
            <div>
              <h3 className="font-display font-bold text-lg tracking-tight mb-1" data-testid="architecture-component-name">{selected?.name}</h3>
              <p className="text-mist text-sm leading-relaxed" data-testid="architecture-component-description">{selected?.description}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
