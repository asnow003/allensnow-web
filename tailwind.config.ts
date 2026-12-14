import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // LCARS palette, after the TNG-era panels.
        lcars: {
          orange: "#FF9900",
          gold: "#FFAA33",
          peach: "#FF9966",
          tan: "#FFCC99",
          butter: "#FFDD99",
          lilac: "#CC99CC",
          violet: "#9999CC",
          blue: "#9999FF",
          sky: "#99CCFF",
          red: "#CC6666",
          ink: "#000000",
        },
      },
      fontFamily: {
        lcars: ["var(--font-lcars)", "Arial Narrow", "sans-serif-condensed", "sans-serif"],
      },
      keyframes: {
        "panel-in": {
          from: { opacity: "0", transform: "translateX(-12px)" },
          to: { opacity: "1", transform: "none" },
        },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        cascade: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        "blink-active": {
          "0%, 100%": { filter: "brightness(1)" },
          "50%": { filter: "brightness(1.25)" },
        },
      },
      animation: {
        "panel-in": "panel-in 420ms cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "fade-in": "fade-in 600ms ease-out both",
        cascade: "cascade 2.4s steps(2, jump-none) infinite",
        "blink-active": "blink-active 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
