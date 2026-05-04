import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        night: "#0f172a",
        surface: "#f8fafc",
        accent: "#2563EB",
        violet: "#7C3AED",
        tech: "#059669",
        gold: "#B58A2A",
      },
      boxShadow: {
        soft: "0 20px 60px rgba(15, 23, 42, 0.08)",
        glow: "0 24px 70px rgba(37, 99, 235, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
