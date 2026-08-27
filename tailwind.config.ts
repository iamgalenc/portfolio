import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#000000",
          900: "#0a0a0a",
          850: "#111111",
          800: "#1a1a1a",
          750: "#1e1e1e",
          700: "#222222",
          600: "#333333",
          500: "#444444",
          400: "#666666",
          300: "#888888",
          200: "#aaaaaa",
          100: "#cccccc",
          50: "#e5e5e5",
        },
      },
      fontFamily: {
        display: [
          "var(--font-instrument-serif)",
          "Instrument Serif",
          "Georgia",
          "serif",
        ],
        sans: [
          "var(--font-instrument-sans)",
          "Instrument Sans",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "var(--font-dm-mono)",
          "DM Mono",
          "ui-monospace",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        window: "var(--os-shadow)",
        glow: "0 0 24px rgba(255,255,255,0.08)",
      },
    },
  },
  plugins: [],
};

export default config;