import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./context/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F5F5F0",
        ink: "#2C2C2B",
        burgundy: "#630F16",
        parchment: "#F5F5F0",
        blush: "#630F16",
        moss: "#2C2C2B",
        graphite: "#2C2C2B"
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 22px 60px rgba(44, 44, 43, 0.10)",
        lift: "0 18px 34px rgba(99, 15, 22, 0.12)"
      },
      borderRadius: {
        ink: "1.2rem"
      }
    }
  },
  plugins: []
};

export default config;
