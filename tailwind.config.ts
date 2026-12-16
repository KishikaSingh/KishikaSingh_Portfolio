import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        cosmic: {
          bg: "var(--cosmic-bg)",
          surface: "var(--cosmic-surface)",
          raised: "var(--cosmic-raised)",
          border: "var(--cosmic-border)",
          "border-hover": "var(--cosmic-border-hover)",
          text: "var(--cosmic-text)",
          muted: "var(--cosmic-muted)",
          primary: "var(--cosmic-primary)", // #FBFF28 Neon Yellow
          secondary: "var(--cosmic-secondary)", // #4CADFF Sky Blue
          accent: "var(--cosmic-accent)", // #FFC026 Warm Gold
          glow: "var(--cosmic-glow)",
          success: "var(--cosmic-success)",
          warning: "var(--cosmic-warning)",
          error: "var(--cosmic-error)",
        },
      },
      fontFamily: {
        sans: ["var(--font-urbanist)", "Urbanist", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        clean: "0 10px 30px -10px rgba(0, 0, 0, 0.4)",
        glow: "0 0 35px -8px rgba(251, 255, 40, 0.25)",
        blueGlow: "0 0 35px -8px rgba(76, 173, 255, 0.3)",
        chat: "0 25px 60px -15px rgba(0, 0, 0, 0.7), 0 0 1px 1px rgba(255, 255, 255, 0.1)",
      },
    },
  },
  plugins: [],
};

export default config;
