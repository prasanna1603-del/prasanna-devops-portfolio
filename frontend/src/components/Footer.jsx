import { Linkedin, Github, Mail, MapPin, Phone, ArrowUp } from "lucide-react";
import Logo from "./Logo";
import { personal, navItems } from "../data/personal";
import { scrollToSection, scrollToTop } from "../lib/scroll";

export default function Footer() {
  return (
    <footer className="relative border-t border-neon/15 bg-ink" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <Logo size={40} />
              <span className="font-display font-extrabold text-2xl tracking-tight">
                PRASANNA<span className="text-neon">.DEVOPS</span>
              </span>
            </div>
            <p className="text-mist text-sm leading-relaxed max-w-sm">
              DevOps Engineer & AWS Cloud Engineer — automating infrastructure, building scalable cloud solutions and
              accelerating deployments.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-mint/30 bg-mint/5" data-testid="footer-status-badge">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-mint opacity-60 animate-ping"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint"></span>
              </span>
              <span className="font-mono text-[11px] tracking-[0.2em] text-mint">OPEN TO OPPORTUNITIES</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs tracking-[0.25em] text-neon mb-5">NAVIGATE</h3>
            <ul className="space-y-2.5">
              {navItems.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => scrollToSection(n.id)}
                    className="text-sm text-mist hover:text-neon transition-colors duration-300"
                    data-testid={`footer-link-${n.id}`}
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs tracking-[0.25em] text-neon mb-5">CONNECT</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`mailto:${personal.email}`} className="flex items-center gap-3 text-mist hover:text-neon transition-colors" data-testid="footer-email">
                  <Mail size={15} className="text-neon shrink-0" /> {personal.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-mist">
                <Phone size={15} className="text-neon shrink-0" /> {personal.phone}
              </li>
              <li className="flex items-center gap-3 text-mist">
                <MapPin size={15} className="text-neon shrink-0" /> {personal.location}
              </li>
              <li className="flex items-center gap-4 pt-2">
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  data-testid="footer-linkedin"
                  className="p-2.5 rounded-lg glass hover:shadow-glow-cyan hover:text-neon text-mist transition-all duration-300"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  data-testid="footer-github"
                  className="p-2.5 rounded-lg glass hover:shadow-glow-violet hover:text-viol text-mist transition-all duration-300"
                >
                  <Github size={18} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-neon/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-mist/70 font-mono">© 2026 Muthu M Prasanna. All rights reserved.</p>
          <p className="text-xs text-mist/70 font-mono">Built with React · Three.js · Tailwind CSS</p>
          <button
            data-testid="footer-back-to-top"
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-mono tracking-widest text-mist hover:text-neon transition-colors"
          >
            <ArrowUp size={14} /> BACK TO TOP
          </button>
        </div>
      </div>
    </footer>
  );
}
