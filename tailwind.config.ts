import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        ebay: {
          blue: "#0064d2",
          "blue-dark": "#004fa0",
          "blue-light": "#e8f0fe",
          red: "#e53238",
          yellow: "#f5af02",
          green: "#86b817",
          bg: "#f7f7f7",
          surface: "#ffffff",
          border: "#e5e5e5",
          text: "#191919",
          muted: "#707070",
        },
      },
      animation: {
        shimmer: "shimmer 1.5s ease-in-out infinite",
        "countdown-pulse": "countdown-pulse 1s ease-in-out infinite",
        "slide-in-left": "slideInLeft 0.5s ease-out",
        "fade-up": "fadeUp 0.6s ease-out",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-468px 0" },
          "100%": { backgroundPosition: "468px 0" },
        },
        "countdown-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      boxShadow: {
        card: "0 2px 8px rgba(0,0,0,0.08)",
        "card-hover": "0 8px 24px rgba(0,0,0,0.12)",
        nav: "0 2px 8px rgba(0,0,0,0.1)",
      },
    },
  },
  plugins: [],
};
export default config;
