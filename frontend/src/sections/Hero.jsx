import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { Download, ChevronDown, MapPin } from "lucide-react";
import { personal } from "../data/personal";
import { scrollToSection } from "../lib/scroll";
import { ease } from "../components/SectionHeading";

const HeroScene = lazy(() => import("../three/HeroScene"));

const easeOut = ease;

function MaskedLine({ children, delay, ready, className = "" }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: "115%" }}
        animate={ready ? { y: "0%" } : { y: "115%" }}
        transition={{ duration: 1, delay, ease: easeOut }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero({ ready }) {
  return (
    <section id="home" data-testid="hero-section" className="relative min-h-screen flex flex-col justify-center overflow-hidden noise">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050816_78%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 pt-28 pb-20">
        <div className="max-w-3xl">
          <MaskedLine ready={ready} delay={0.1}>
            <p className="font-mono text-[11px] sm:text-xs tracking-[0.3em] text-neon flex items-center gap-3 mb-6" data-testid="hero-eyebrow">
              <span className="inline-block h-2 w-2 rounded-full bg-mint animate-pulse" />
              DEVOPS ENGINEER // AWS CLOUD ENGINEER
              <span className="hidden sm:inline-flex items-center gap-1.5 text-mist/80 normal-case tracking-normal">
                <MapPin size={12} /> Chennai, India
              </span>
            </p>
          </MaskedLine>

          <h1 className="font-display font-extrabold tracking-tight leading-[1.06] text-4xl sm:text-6xl lg:text-[4.6rem]">
            <MaskedLine ready={ready} delay={0.22}>
              <span className="text-white">Hi, I&apos;m</span>
            </MaskedLine>
            <MaskedLine ready={ready} delay={0.34}>
              <span className="text-gradient">Muthu M Prasanna</span>
            </MaskedLine>
          </h1>

          <MaskedLine ready={ready} delay={0.5}>
            <p className="mt-5 text-base sm:text-lg font-semibold text-white/90" data-testid="hero-professional-heading">
              DevOps Engineer <span className="text-neon">|</span> AWS Cloud Engineer
            </p>
          </MaskedLine>

          <MaskedLine ready={ready} delay={0.6}>
            <p className="mt-4 text-lg sm:text-xl leading-relaxed text-[#D1D5DB]" data-testid="hero-tagline">
              {personal.tagline}
            </p>
          </MaskedLine>

          <MaskedLine ready={ready} delay={0.7}>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-mist max-w-xl" data-testid="hero-support-text">
              {personal.heroSupport}
            </p>
          </MaskedLine>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.9, ease: easeOut }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
            data-testid="hero-cta-group"
          >
            <button
              data-testid="hero-primary-cta"
              onClick={() => scrollToSection("projects")}
              className="group relative px-8 py-4 rounded-xl animated-gradient text-ink font-bold text-sm tracking-wide transition-transform duration-300 hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              Explore My Work
            </button>
            <a
              data-testid="hero-secondary-cta"
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Muthu_M_Prasanna_Resume.pdf"
              className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl gradient-border text-white font-semibold text-sm tracking-wide hover:shadow-glow-cyan transition-all duration-300 focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <Download size={17} className="text-neon" />
              Download Resume
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1.15 }}
            className="mt-8 font-mono text-[11px] tracking-[0.2em] text-mint/90"
            data-testid="hero-open-status"
          >
            $ open_to_work --roles "junior-devops, aws-cloud, cloud-support, sre"
          </motion.p>
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.6, duration: 0.8 }}
        onClick={() => scrollToSection("about")}
        data-testid="hero-scroll-indicator"
        aria-label="Scroll to about section"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-mist hover:text-neon transition-colors"
      >
        <span className="font-mono text-[10px] tracking-[0.3em]">SCROLL</span>
        <motion.span animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
          <ChevronDown size={20} />
        </motion.span>
      </motion.button>
    </section>
  );
}
