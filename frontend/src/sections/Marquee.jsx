import { marqueeItems } from "../data/project";

export default function Marquee() {
  const track = [...marqueeItems, ...marqueeItems];
  return (
    <div
      className="relative py-5 border-y border-neon/15 bg-deep/60 backdrop-blur-md overflow-hidden"
      data-testid="editorial-marquee"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee">
        {track.map((item, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 font-mono text-xs sm:text-sm tracking-[0.25em] text-mist/90 whitespace-nowrap">
            {item}
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-neon/70" />
          </span>
        ))}
      </div>
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
