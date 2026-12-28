import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Cpu, Layers3 } from "lucide-react";
import SectionHeading, { Reveal, ease } from "../components/SectionHeading";
import TechIcon from "../components/TechIcon";
import { projects } from "../data/project";
import { getLenis } from "../lib/scroll";

const defaultFlow = [
  { icon: "siGithub", label: "GitHub", color: "#FFFFFF" },
  { icon: "siJenkins", label: "Jenkins", color: "#D24939" },
  { icon: "siDocker", label: "Docker Build", color: "#2496ED" },
  { icon: "aws", label: "AWS EC2", color: "#FF9900" },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const lenis = getLenis();
    if (selectedProject) {
      lenis?.stop();
      const onKey = (e) => e.key === "Escape" && setSelectedProject(null);
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        lenis?.start();
      };
    }
  }, [selectedProject]);

  return (
    <section id="projects" data-testid="projects-section" className="relative py-24 sm:py-28 bg-deep/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeading
          eyebrow="PROJECTS"
          title="Hands-on CI/CD and Cloud Automation Projects."
          description="End-to-end DevOps pipelines automating builds, code quality checks, containerization, and deployments on AWS."
          testid="projects-heading"
        />

        <div className="space-y-10">
          {projects.map((project, index) => {
            const flow = project.flow || defaultFlow;
            return (
              <Reveal key={project.id} delay={0.06 * index}>
                <div
                  data-testid={`project-card-${project.id}`}
                  className="group relative rounded-3xl gradient-border overflow-hidden grid grid-cols-1 lg:grid-cols-2"
                >
                  <div className="relative p-8 sm:p-10 bg-[radial-gradient(circle_at_30%_20%,rgba(0,212,255,0.08),transparent_60%)] min-h-[300px] flex flex-col justify-center">
                    <div className="absolute inset-0 opacity-[0.04] group-hover:opacity-[0.09] transition-opacity duration-700 bg-[linear-gradient(rgba(0,212,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.5)_1px,transparent_1px)] bg-[size:28px_28px]" />
                    <p className="font-mono text-[11px] tracking-[0.25em] text-neon mb-8">DEPLOYMENT FLOW // HOVER TO ACTIVATE</p>
                    <div className="space-y-5 relative" data-testid={`project-flow-diagram-${project.id}`}>
                      {flow.map((f, i) => (
                        <div key={f.label}>
                          <div className="flex items-center gap-4">
                            <span
                              className="glass-strong rounded-xl p-3 flex items-center gap-3 min-w-[190px] transition-all duration-500 group-hover:shadow-glow-cyan group-hover:-translate-y-0.5"
                              style={{ borderColor: `${f.color}44` }}
                            >
                              <span style={{ color: f.color }}>
                                <TechIcon icon={f.icon} size={22} />
                              </span>
                              <span className="font-mono text-xs tracking-wider text-white">{f.label}</span>
                            </span>
                            <div className="flex-1 h-px bg-gradient-to-r from-neon/50 to-viol/40 relative overflow-visible">
                              {i < flow.length - 1 && (
                                <motion.span
                                  className="absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-mint shadow-glow-mint"
                                  animate={{ left: ["0%", "calc(100% - 7px)"], opacity: [0, 1, 1, 0] }}
                                  transition={{ repeat: Infinity, duration: 1.6, delay: i * 0.4, ease: "linear" }}
                                />
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                      <div className="flex items-center gap-4">
                        <span className="glass-strong rounded-xl p-3 flex items-center gap-3 min-w-[190px] border-mint/40" style={{ borderColor: "#00FFA344" }}>
                          <span className="text-mint"><TechIcon icon="check" size={22} /></span>
                          <span className="font-mono text-xs tracking-wider text-white">App Running</span>
                        </span>
                        <div className="flex-1 h-px bg-mint/30" />
                      </div>
                    </div>
                  </div>

                  <div className="p-8 sm:p-10 flex flex-col">
                    <div className="flex flex-wrap gap-2 mb-6" data-testid={`project-technologies-${project.id}`}>
                      {project.technologies.map((t) => (
                        <span key={t} className="px-3 py-1.5 rounded-full border border-viol/30 bg-viol/10 text-[11px] font-mono tracking-wider text-viol">
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-tight mb-4" data-testid={`project-title-${project.id}`}>{project.title}</h3>
                    <p className="text-mist text-[15px] leading-relaxed mb-6">{project.description}</p>
                    <ul className="space-y-2.5 mb-8">
                      {project.contributions.slice(0, 3).map((c, i) => (
                        <li key={i} className="flex gap-3 text-sm text-mist leading-relaxed">
                          <Cpu size={15} className="text-neon shrink-0 mt-0.5" />
                          {c}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-4">
                      <button
                        data-testid={`project-view-details-button-${project.id}`}
                        onClick={() => setSelectedProject(project)}
                        className="px-6 py-3 rounded-xl animated-gradient text-ink font-bold text-sm tracking-wide hover:scale-[1.02] transition-transform duration-300 flex items-center gap-2"
                      >
                        <Layers3 size={16} /> View Project Details
                      </button>
                      <a
                        data-testid={`project-github-button-${project.id}`}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 rounded-xl gradient-border font-semibold text-sm text-white flex items-center gap-2 hover:shadow-glow-cyan transition-shadow duration-300"
                      >
                        <TechIcon icon="siGithub" size={16} /> GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            data-testid="project-modal-dialog"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.4, ease }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-7 sm:p-9 relative"
              role="dialog"
              aria-modal="true"
              aria-label="Project details"
            >
              <button
                data-testid="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 p-2 rounded-full border border-white/15 text-mist hover:text-white hover:border-neon/50 transition-colors"
              >
                <X size={16} />
              </button>
              <p className="font-mono text-[11px] tracking-[0.25em] text-neon mb-3">PROJECT OVERVIEW</p>
              <h3 className="font-display text-2xl font-bold tracking-tight mb-4 pr-8">{selectedProject.title}</h3>
              <p className="text-mist text-[15px] leading-relaxed mb-7">{selectedProject.description}</p>

              <p className="font-mono text-[11px] tracking-[0.25em] text-neon mb-3">TECHNOLOGIES USED</p>
              <div className="flex flex-wrap gap-2 mb-7">
                {selectedProject.technologies.map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-full border border-neon/25 bg-neon/5 text-[11px] font-mono text-neon">{t}</span>
                ))}
              </div>

              <p className="font-mono text-[11px] tracking-[0.25em] text-neon mb-3">KEY CONTRIBUTIONS</p>
              <ul className="space-y-3 mb-7">
                {selectedProject.contributions.map((c, i) => (
                  <li key={i} className="flex gap-3 text-sm text-mist leading-relaxed">
                    <span className="font-mono text-[10px] text-mint mt-1 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                    {c}
                  </li>
                ))}
              </ul>

              <p className="font-mono text-[11px] tracking-[0.25em] text-neon mb-3">DEPLOYMENT ARCHITECTURE</p>
              <div className="space-y-0 mb-8">
                {selectedProject.architecture.map((a, i) => (
                  <div key={a.stage} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="h-2.5 w-2.5 rounded-full bg-neon border border-neon/50" />
                      {i < selectedProject.architecture.length - 1 && <span className="w-px flex-1 bg-gradient-to-b from-neon/50 to-viol/30 min-h-[26px]" />}
                    </div>
                    <div className="pb-4">
                      <p className="text-sm font-semibold text-white">{a.stage}</p>
                      <p className="text-xs text-mist mt-0.5">{a.note}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="project-modal-github-button"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl animated-gradient text-ink font-bold text-sm"
              >
                <ExternalLink size={16} /> View on GitHub
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
