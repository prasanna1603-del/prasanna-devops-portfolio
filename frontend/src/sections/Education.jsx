import { GraduationCap, Award, MapPin, CalendarDays } from "lucide-react";
import SectionHeading, { Reveal } from "../components/SectionHeading";
import { education, certifications } from "../data/education";

export default function Education() {
  return (
    <section id="education" data-testid="education-section" className="relative py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <SectionHeading
          eyebrow="EDUCATION & CERTIFICATION"
          title="Foundations in computer science, sharpened by cloud training."
          testid="education-heading"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-testid="education-cards">
          {education.map((e, i) => (
            <Reveal key={e.short} delay={0.08 * i} className="h-full">
              <div
                data-testid={`education-card-${i}`}
                className="glass rounded-2xl p-7 h-full hover:border-neon/40 hover:shadow-glow-cyan transition-all duration-500 group relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-neon/10 blur-2xl group-hover:bg-neon/20 transition-colors duration-700" />
                <div className="flex items-start justify-between mb-6">
                  <span className="p-3.5 rounded-xl bg-ink/80 border border-neon/20 text-neon animate-floaty">
                    <GraduationCap size={24} />
                  </span>
                  <span className="font-mono text-[11px] tracking-wider text-mist flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10">
                    <CalendarDays size={12} /> {e.duration}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight" data-testid={`education-degree-${i}`}>{e.degree}</h3>
                <p className="font-mono text-xs text-neon mt-1">{e.short}</p>
                <p className="mt-3 text-sm text-mist flex items-center gap-2" data-testid={`education-institution-${i}`}>
                  <MapPin size={13} className="text-viol shrink-0" /> {e.institution}
                </p>
                <p className="mt-4 inline-block px-3.5 py-1.5 rounded-lg gradient-border font-mono text-xs text-mint" data-testid={`education-score-${i}`}>
                  {e.score}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-8">
          <div
            data-testid="certification-card"
            className="relative rounded-2xl gradient-border p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(139,92,246,0.12),transparent_55%)]" />
            <div className="relative shrink-0">
              <span className="block p-4 rounded-2xl bg-ink/90 border border-viol/30 text-viol">
                <Award size={30} />
              </span>
              <span className="absolute inset-0 rounded-2xl border border-viol/40 animate-pulseRing" />
            </div>
            <div className="relative flex-1">
              <p className="font-mono text-[11px] tracking-[0.25em] text-neon mb-1.5">CERTIFICATION & TRAINING</p>
              <h3 className="font-display text-xl font-bold tracking-tight" data-testid="certification-name">{certifications[0].name}</h3>
              <p className="mt-1.5 text-sm text-mist" data-testid="certification-institution">
                {certifications[0].institution} · {certifications[0].year}
              </p>
            </div>
            <span className="relative font-mono text-[11px] tracking-[0.2em] text-mint border border-mint/30 bg-mint/5 rounded-full px-4 py-2">
              {certifications[0].year}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
