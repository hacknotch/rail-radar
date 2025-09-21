/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rail-blue': '#1e40af',
        'rail-red': '#dc2626',
        'rail-green': '#059669',
        'rail-yellow': '#d97706',
      }
    },
  },
  plugins: [],
}

