/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./context/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#FFF6F9",
        surface: "#FFFFFF",
        primary: {
          DEFAULT: "#D6336C",
          dark: "#A61E4D",
          light: "#FFD9E6",
        },
        gold: "#C9A24B",
        ink: "#2B1428",
        muted: "#8A6478",
        line: "#F3D9E4",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-manrope)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      borderRadius: {
        tag: "4px 14px 14px 4px",
      },
      boxShadow: {
        soft: "0 12px 30px -12px rgba(166, 30, 77, 0.25)",
      },
    },
  },
  plugins: [],
};
