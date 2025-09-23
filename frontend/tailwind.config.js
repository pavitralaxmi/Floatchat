/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        indigo: "#1E3A8A",
        deepblue: "#0F5F73",
        teal: "#2EC4B6",
        aqua: "#3EDBF0",
        softgrey: "#E5E5E5",
        coral: "#FF5A5F",
      },
      backgroundImage: {
        'gradient-ocean': 'linear-gradient(to right, #1E3A8A, #0F5F73, #2EC4B6)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}