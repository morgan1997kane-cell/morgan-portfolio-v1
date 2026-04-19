import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        graphite: "#111113",
        mist: "#f4f4f0",
        steel: "#9aa3ad",
        signal: "#7dd3fc",
        ember: "#f87171"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Arial", "sans-serif"]
      },
      boxShadow: {
        media: "0 24px 80px rgba(0, 0, 0, 0.55)"
      }
    }
  },
  plugins: []
};

export default config;
