import { Clock, Briefcase, Layers, GraduationCap, Cloud } from "lucide-react";
import SectionHeading, { Reveal } from "../components/SectionHeading";
import { personal } from "../data/personal";

const statIcons = { clock: Clock, briefcase: Briefcase, layers: Layers, graduation: GraduationCap, cloud: Cloud };

export default function About() {
  return (
    <section id="about" data-testid="about-section" className="relative py-24 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <Reveal className="lg:col-span-5" data-testid="about-avatar-frame">
          <div className="relative mx-auto max-w-sm group">
            <div className="absolute -inset-3 bg-gradient-to-br from-neon/25 via-viol/20 to-mint/15 rounded-[2rem] blur-2xl opacity-60 group-hover:opacity-90 transition-opacity duration-700" />
            <div className="relative rounded-[1.75rem] overflow-hidden gradient-border" data-testid="about-avatar">
              <img
                src={personal.avatarUrl}
                alt="3D illustration of a cloud engineer working with holographic infrastructure dashboards"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-neon to-transparent animate-scanline" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="glass-strong rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-mint flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-mint animate-pulse" /> ENGINEER MODE: ACTIVE
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <SectionHeading
            align="left"
            eyebrow="ABOUT ME"
            title="Cloud infrastructure, automation and continuous delivery — that's my craft."
            testid="about-heading"
          />
          <div className="space-y-5 -mt-6">
            {personal.about.map((p, i) => (
              <Reveal key={i} delay={0.08 * i}>
                <p className="text-mist leading-relaxed text-[15px] sm:text-base">{p}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4" data-testid="about-stats-grid">
            {personal.stats.map((s, i) => {
              const Icon = statIcons[s.icon];
              return (
                <Reveal key={s.label} delay={0.06 * i} className="h-full">
                  <div className="glass rounded-2xl p-4 h-full flex flex-col justify-between gap-3 hover:border-neon/40 hover:shadow-glow-cyan transition-all duration-500 group" data-testid="about-stat-card">
                    <Icon size={20} className="text-neon group-hover:scale-110 transition-transform duration-300" />
                    <div>
                      <p className="font-display font-bold text-sm sm:text-base text-white leading-snug">{s.value}</p>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-mist/80 uppercase mt-1">{s.label}</p>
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
