/** @type {import('tailwindcss').Config} */
module.exports = {
    blocklist: ["overline"],
    darkMode: ["class"],
    content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Syne", "sans-serif"],
        sans: ["'Plus Jakarta Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"]
      },
      colors: {
        ink: "#050816",
        deep: "#0B1120",
        panel: "#111827",
        panel2: "#162032",
        neon: "#00D4FF",
        viol: "#8B5CF6",
        mint: "#00FFA3",
        mist: "#A1A1AA"
      },
      boxShadow: {
        "glow-cyan": "0 0 25px rgba(0,212,255,0.25)",
        "glow-violet": "0 0 25px rgba(139,92,246,0.25)",
        "glow-mint": "0 0 20px rgba(0,255,163,0.22)"
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        scanline: { "0%": { top: "-10%" }, "100%": { top: "110%" } },
        dashmove: { to: { strokeDashoffset: "-24" } },
        pulseRing: { "0%": { transform: "scale(0.9)", opacity: "0.7" }, "100%": { transform: "scale(1.9)", opacity: "0" } },
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.25" } }
      },
      animation: {
        marquee: "marquee 70s linear infinite",
        floaty: "floaty 6s ease-in-out infinite",
        scanline: "scanline 4.5s linear infinite",
        dashmove: "dashmove 1.2s linear infinite",
        pulseRing: "pulseRing 2.4s ease-out infinite",
        blink: "blink 1.4s step-start infinite"
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
};
