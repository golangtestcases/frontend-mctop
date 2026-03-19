import type { Config } from "tailwindcss";
import { heroui } from "@heroui/theme";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--color-bg)",
        foreground: "var(--color-fg)",
        surface: {
          1: "var(--color-surface-1)",
          2: "var(--color-surface-2)",
          3: "var(--color-surface-3)",
        },
        brand: {
          DEFAULT: "var(--color-brand)",
          muted: "var(--color-brand-muted)",
        },
        accent: "var(--color-accent)",
        border: "var(--color-border)",
      },
      boxShadow: {
        card: "0 18px 35px -24px rgba(0, 0, 0, 0.75)",
      },
      backgroundImage: {
        "ambient-grid":
          "radial-gradient(circle at 1px 1px, rgba(94, 116, 168, 0.15) 1px, transparent 0)",
      },
    },
  },
  plugins: [heroui()],
};

export default config;
