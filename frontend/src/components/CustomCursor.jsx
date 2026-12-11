import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const pos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let raf;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      const t = e.target;
      setHovering(!!t.closest("a, button, [role=button], input, textarea, [data-cursor]"));
    };

    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16;
      ringPos.y += (pos.y - ringPos.y) * 0.16;
      if (ring.current) ring.current.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <style>{`@media (pointer: fine) { body, a, button, input, textarea, [role=button] { cursor: none; } }`}</style>
      <div
        ref={dot}
        className="fixed top-0 left-0 z-[99] pointer-events-none will-change-transform"
        aria-hidden="true"
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-200 ${
            hovering ? "w-2 h-2 bg-mint" : "w-1.5 h-1.5 bg-neon"
          }`}
        />
      </div>
      <div
        ref={ring}
        className="fixed top-0 left-0 z-[99] pointer-events-none will-change-transform"
        aria-hidden="true"
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-300 ${
            hovering
              ? "w-14 h-14 border-mint/70 bg-mint/5"
              : "w-8 h-8 border-neon/50 bg-neon/5"
          }`}
        />
      </div>
    </>
  );
}
