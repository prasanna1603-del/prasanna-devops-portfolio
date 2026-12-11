import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import Logo from "./Logo";
import { navItems, personal } from "../data/personal";
import { scrollToSection } from "../lib/scroll";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navItems.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-38% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id) => {
    setOpen(false);
    setTimeout(() => scrollToSection(id), open ? 250 : 0);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong shadow-glow-cyan/10" : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between h-[72px] px-4 sm:px-8" aria-label="Primary">
        <button
          data-testid="navbar-logo"
          onClick={() => go("home")}
          className="flex items-center gap-3 group"
          aria-label="Go to home"
        >
          <Logo size={34} />
          <span className="hidden sm:block font-display font-bold tracking-tight text-sm">
            Muthu M Prasanna
            <span className="text-neon font-mono text-[10px] block -mt-0.5 tracking-[0.25em]">DEVOPS // AWS</span>
          </span>
        </button>

        <ul className="hidden lg:flex items-center gap-1">
          {navItems.map((n) => (
            <li key={n.id}>
              <button
                data-testid={`navbar-link-${n.id}`}
                onClick={() => go(n.id)}
                className={`relative px-4 py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 rounded-full ${
                  active === n.id ? "text-neon" : "text-mist hover:text-white"
                }`}
              >
                {n.label}
                {active === n.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-neon/10 border border-neon/25"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            </li>
          ))}
          <li className="ml-3">
            <a
              data-testid="navbar-resume-button"
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Muthu_M_Prasanna_Resume.pdf"
              className="flex items-center gap-2 text-[13px] font-semibold px-4 py-2 rounded-full gradient-border text-mint hover:shadow-glow-mint transition-shadow duration-300"
            >
              <Download size={14} /> Resume
            </a>
          </li>
        </ul>

        <button
          data-testid="mobile-menu-trigger"
          className="lg:hidden p-2 text-white"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu-overlay"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden glass-strong fixed top-[72px] left-0 right-0 bottom-0 z-40 px-6 pt-8"
          >
            <ul className="space-y-2">
              {navItems.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    data-testid={`navbar-link-${n.id}`}
                    onClick={() => go(n.id)}
                    className={`w-full text-left py-3 px-4 rounded-xl font-display text-xl font-bold tracking-tight ${
                      active === n.id ? "text-neon bg-neon/5" : "text-white"
                    }`}
                  >
                    <span className="font-mono text-xs text-mist mr-3">0{i + 1}</span>
                    {n.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <motion.a
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Muthu_M_Prasanna_Resume.pdf"
              className="mt-8 flex items-center justify-center gap-2 gradient-border rounded-xl py-3.5 font-semibold text-mint"
              data-testid="mobile-resume-button"
            >
              <Download size={18} /> Download Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
