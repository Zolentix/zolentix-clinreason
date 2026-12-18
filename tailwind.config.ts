import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        ink: "var(--ink)",
        teal: { DEFAULT: "var(--teal)", light: "var(--teal-light)" },
        red: { DEFAULT: "var(--red)" },
        cream: "var(--cream)",
        "warm-gray": "var(--warm-gray)",
        rule: "var(--rule)",
        background: "var(--paper)",
        foreground: "var(--ink)",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "Menlo", "monospace"],
      },
      borderColor: {
        DEFAULT: "var(--rule)",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.45s ease-out both",
        "fade-in": "fadeIn 0.3s ease-out both",
        "slide-left": "slideInLeft 0.4s ease-out both",
        "pulse-glow": "pulseGlow 2.5s ease-in-out infinite",
        float: "float 3.5s ease-in-out infinite",
        breathe: "breathe 2s ease-in-out infinite",
        "expand-bar": "expandBar 0.8s ease-out both",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideInLeft: {
          from: { opacity: "0", transform: "translateX(-16px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        pulseGlow: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(26,86,83,0.15)" },
          "50%": { boxShadow: "0 0 24px 6px rgba(26,86,83,0.1)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
        breathe: {
          "0%,100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        expandBar: {
          from: { width: "0%" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
