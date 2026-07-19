import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        clay: {
          50: "#FBF3EE",
          100: "#F4DFD1",
          200: "#E7BCA0",
          300: "#D9986E",
          400: "#CC7A4B",
          500: "#C1613A", // primary brand
          600: "#A34E2E",
          700: "#803D24",
          800: "#5C2C1A",
          900: "#3A1B10",
        },
        sand: {
          50: "#FBF7F0",
          100: "#F5EDDF",
          200: "#EDE3D3", // light bg
          300: "#E1D2BA",
        },
        moss: {
          400: "#4C7856",
          500: "#35573F", // secondary / farmland
          600: "#274330",
          700: "#1C3122",
        },
        gold: {
          400: "#D9AF5C",
          500: "#C99B3F", // accent / price
          600: "#A87E2F",
        },
        charcoal: {
          800: "#2A241D",
          900: "#211C17", // dark bg
          950: "#161210",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        topo: "url('/topo.svg')",
      },
    },
  },
  plugins: [],
};
export default config;
