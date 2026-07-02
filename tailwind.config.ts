import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#14532D",
          600: "#1A5D3A",
          500: "#2E7D4F",
        },
        moss: "#3F7A52",
        lime: "#9CCB3B",
        honey: "#E4A93C",
        cream: {
          DEFAULT: "#FAF6EC",
          2: "#F2ECDB",
        },
        ink: {
          DEFAULT: "#1C241B",
          soft: "#55604F",
        },
        line: "#E7DFCC",
        produce: {
          tomato: "#C7402F",
          citrus: "#E07B23",
          berry: "#8E2B5E",
          blue: "#2B5B8E",
          grape: "#6B4A8E",
        },
      },
      fontFamily: {
        display: ["Bricolage Grotesque", "system-ui", "sans-serif"],
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      borderRadius: {
        card: "20px",
        xl2: "28px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(28,36,27,.05), 0 4px 14px rgba(28,36,27,.06)",
        lift: "0 10px 34px rgba(28,36,27,.12)",
        glow: "0 14px 40px rgba(20,83,45,.18)",
      },
      maxWidth: { content: "1200px" },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
