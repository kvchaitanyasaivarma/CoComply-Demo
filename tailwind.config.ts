import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        space: "var(--space)",
        navy: "var(--navy)",
        "navy-glass": "var(--navy-glass)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        teal: "var(--teal)",
        "teal-dim": "var(--teal-dim)",
        "teal-glow": "var(--teal-glow)",
        gold: "var(--gold)",
        "gold-dim": "var(--gold-dim)",
        "gold-glow": "var(--gold-glow)",
        blue: "var(--blue)",
        purple: "var(--purple)",
        green: "var(--green)",
        amber: "var(--amber)",
        rose: "var(--rose)",
        white: "var(--white)",
        muted: "var(--muted)",
        "muted-2": "var(--muted-2)",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        "spin-slow": "spin 20s linear infinite",
        "spin-reverse-slow": "spin-reverse 30s linear infinite",
      },
      keyframes: {
        "spin-reverse": {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
