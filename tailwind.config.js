/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        accent: "#8ef0ff",
        surface: "#0d111a"
      },
      boxShadow: {
        glass: "0 20px 55px rgba(0, 0, 0, 0.45)",
        spotlight: "0 0 80px rgba(142, 240, 255, 0.3)"
      }
    }
  },
  plugins: []
};
