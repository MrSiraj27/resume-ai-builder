import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "surface": "#131314",
        "surface-container-high": "#2a2a2b",
        "tertiary-fixed": "#e4e1e6",
        "primary-fixed": "#d8e2ff",
        "on-primary-fixed": "#001a42",
        "outline-variant": "#424754",
        "on-surface": "#e5e2e3",
        "surface-container-highest": "#353436",
        "on-secondary-fixed-variant": "#6900b3",
        "on-primary": "#002e6a",
        "error": "#ffb4ab",
        "background": "#131314",
        "surface-container-lowest": "#0e0e0f",
        "surface-bright": "#3a393a",
        "tertiary-fixed-dim": "#c8c5ca",
        "outline": "#8c909f",
        "on-primary-container": "#00285d",
        "inverse-primary": "#005ac2",
        "on-background": "#e5e2e3",
        "on-secondary-container": "#d6a9ff",
        "surface-container-low": "#1c1b1c",
        "on-tertiary-fixed": "#1b1b1e",
        "inverse-surface": "#e5e2e3",
        "surface-container": "#201f20",
        "secondary-fixed-dim": "#ddb7ff",
        "tertiary-container": "#929094",
        "on-tertiary-fixed-variant": "#47464a",
        "on-primary-fixed-variant": "#004395",
        "surface-tint": "#adc6ff",
        "error-container": "#93000a",
        "inverse-on-surface": "#313031",
        "on-error-container": "#ffdad6",
        "on-secondary-fixed": "#2c0051",
        "secondary-container": "#6f00be",
        "primary-container": "#4d8eff",
        "surface-variant": "#353436",
        "tertiary": "#c8c5ca",
        "on-tertiary-container": "#2a292d",
        "primary-fixed-dim": "#adc6ff",
        "on-secondary": "#490080",
        "on-tertiary": "#303033",
        "on-error": "#690005",
        "secondary": "#ddb7ff",
        "primary": "#adc6ff",
        "on-surface-variant": "#c2c6d6",
        "surface-dim": "#131314",
        "secondary-fixed": "#f0dbff"
      },
      fontFamily: {
        "headline": ["Montserrat", "Plus Jakarta Sans"],
        "body": ["Inter"],
        "label": ["Inter"]
      },
      borderRadius: {"DEFAULT": "0.125rem", "lg": "0.25rem", "xl": "0.5rem", "full": "0.75rem"},
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;