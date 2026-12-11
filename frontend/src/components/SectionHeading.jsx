import { motion } from "framer-motion";

export const ease = [0.16, 1, 0.3, 1];

export function Reveal({ children, delay = 0, y = 30, className = "", ...rest }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export default function SectionHeading({ eyebrow, title, description, align = "center", testid }) {
  const alignCls = align === "left" ? "text-left items-start" : "text-center items-center mx-auto";
  return (
    <div className={`flex flex-col ${alignCls} max-w-3xl mb-14 sm:mb-16`}>
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-neon mb-4 flex items-center gap-3">
          {align === "left" && <span className="h-px w-8 bg-neon/50" />}
          {eyebrow}
          {align !== "left" && <span className="h-px w-8 bg-neon/50" />}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          data-testid={testid}
          className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight"
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-mist text-base leading-relaxed">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
