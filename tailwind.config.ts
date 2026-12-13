import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#161311",
        navy: "#1A1512",
        royal: "#9E1B24",
        red: "#C8232C",
        gold: "#E5A93C",
        paper: "#FAF7F2",
      },
      keyframes: {
        rise: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "0" },
          "15%": { opacity: ".9" },
          "100%": { transform: "translateY(-95vh) scale(.3)", opacity: "0" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        urdu: ["var(--font-urdu)", "serif"],
        mono: ["var(--font-mono)", "monospace"],
        cond: ["var(--font-cond)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
