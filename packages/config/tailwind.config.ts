import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "../../apps/landing/app/**/*.{ts,tsx}",
    "../../apps/landing/components/**/*.{ts,tsx}",
    "../../apps/landing/lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"]
      },
      colors: {
        primary: {
          DEFAULT: "var(--color-primary)",
          foreground: "var(--color-primary-foreground)"
        },
        secondary: {
          DEFAULT: "var(--color-secondary)",
          foreground: "var(--color-secondary-foreground)"
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          foreground: "var(--color-accent-foreground)"
        },
        neutral: {
          100: "var(--color-neutral-100)",
          200: "var(--color-neutral-200)",
          300: "var(--color-neutral-300)",
          500: "var(--color-neutral-500)",
          700: "var(--color-neutral-700)",
          900: "var(--color-neutral-900)"
        }
      },
      spacing: {
        "cls-xs": "var(--space-xs)",
        "cls-sm": "var(--space-sm)",
        "cls-md": "var(--space-md)",
        "cls-lg": "var(--space-lg)",
        "cls-xl": "var(--space-xl)"
      },
      backgroundImage: {
        "hero-gradient": "var(--gradient-hero)"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
