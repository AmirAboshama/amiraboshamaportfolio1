/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#f4f5fb",
        muted: "#94a3b8",
        faint: "#64748b",
        bg: "#05060a",
        surface: "#10131c",
        "surface-2": "#161a26",
        line: "rgba(244,245,251,0.09)",
        accent: {
          DEFAULT: "#f97316",
          soft: "rgba(249,115,22,0.14)",
          dark: "#ea580c",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
      },
      maxWidth: {
        wrap: "1180px",
      },
    },
  },
  plugins: [],
};
