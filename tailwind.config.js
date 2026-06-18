/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        secondary: "#111827",
        accent: "#ffffff",
        borderColor: "#374151",
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },

      boxShadow: {
        navbar: "0 4px 20px rgba(0, 0, 0, 0.3)",
      },

      borderRadius: {
        navbar: "12px",
      },
    },
  },
  plugins: [],
};