import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        void: "#0A0A0F",
        graphite: "#12121A",
        panel: "#1A1A24",
        cyan: {
          DEFAULT: "#00F0FF",
          dim: "#00C4D4",
          glow: "#00F0FF40",
        },
        magenta: {
          DEFAULT: "#FF00AA",
          dim: "#D4008C",
          glow: "#FF00AA40",
        },
        gold: "#C9A227",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      boxShadow: {
        "neon-cyan": "0 0 20px #00F0FF40, 0 0 40px #00F0FF20",
        "neon-magenta": "0 0 20px #FF00AA40, 0 0 40px #FF00AA20",
        "panel": "0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
