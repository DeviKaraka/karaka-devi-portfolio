import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#05060f",
          900: "#0a0c1b",
          800: "#12142b",
          700: "#1b1e3a",
        },
        accent: {
          blue: "#5b8cff",
          indigo: "#7c6cff",
          purple: "#b06cff",
          pink: "#ff6cd9",
          cyan: "#5be3ff",
        },
        light: {
          50: "#f7f7fc",
          100: "#eef0fa",
          200: "#dfe2f5",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grad-primary": "linear-gradient(135deg, #5b8cff 0%, #7c6cff 45%, #b06cff 100%)",
        "grad-radial-glow": "radial-gradient(circle at 50% 0%, rgba(124,108,255,0.25), transparent 60%)",
        "grad-mesh": "conic-gradient(from 180deg at 50% 50%, #5b8cff, #7c6cff, #b06cff, #ff6cd9, #5be3ff, #5b8cff)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(20, 20, 50, 0.37)",
        "glow-blue": "0 0 40px -8px rgba(91,140,255,0.55)",
        "glow-purple": "0 0 40px -8px rgba(176,108,255,0.55)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        blob: "blob 18s ease-in-out infinite",
        "spin-slow": "spin 12s linear infinite",
        marquee: "marquee 30s linear infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
        typing: "typing 3.2s steps(28, end)",
        blink: "blink 0.8s step-end infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(3deg)" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-40px) scale(1.1)" },
          "66%": { transform: "translate(-20px,20px) scale(0.95)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        typing: {
          from: { width: "0" },
          to: { width: "100%" },
        },
        blink: {
          "50%": { borderColor: "transparent" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
