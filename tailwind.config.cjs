/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
  extend: {
    colors: {
      primary: "rgb(var(--primary) / <alpha-value>)",
      "primary-dark": "var(--primary-dark)",
      secondary: "var(--secondary)",
      background: "var(--background)",
      text: "var(--text)",
      "text-light": "var(--text-light)",
      border: "var(--border)",
    },
  },
},
  plugins: [],
}