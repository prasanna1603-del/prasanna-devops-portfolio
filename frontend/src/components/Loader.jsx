import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";

const bootLines = [
  "› initializing cloud environment…",
  "› mounting orbital infrastructure nodes…",
  "› linking CI/CD pipeline…",
  "› pipeline ready — welcome aboard",
];

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t1 = setInterval(() => setProgress((p) => Math.min(100, p + 4 + Math.random() * 8)), 70);
    const t2 = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 650);
    }, 2100);
    return () => { clearInterval(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          data-testid="loader"
          className="fixed inset-0 z-[100] bg-ink flex items-center justify-center noise"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="w-[min(420px,86vw)]">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4 mb-8"
            >
              <Logo size={52} />
              <div>
                <p className="font-display font-extrabold text-xl tracking-tight">Muthu M Prasanna</p>
                <p className="font-mono text-[11px] tracking-[0.3em] text-neon">DEVOPS // AWS CLOUD</p>
              </div>
            </motion.div>
            <div className="space-y-1.5 font-mono text-xs text-mist min-h-[88px]">
              {bootLines.map((l, i) => (
                <motion.p
                  key={l}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + i * 0.38 }}
                  className={i === bootLines.length - 1 ? "text-mint" : ""}
                >
                  {l}
                </motion.p>
              ))}
            </div>
            <div className="mt-6 h-[3px] w-full bg-panel rounded-full overflow-hidden">
              <div
                className="h-full animated-gradient rounded-full transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 font-mono text-[11px] text-mist/70 text-right">{Math.min(100, Math.round(progress))}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
