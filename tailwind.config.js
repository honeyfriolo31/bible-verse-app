/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Lato"', 'sans-serif'],
      },
      colors: {
        parchment: '#f5f0e8',
        gold: '#b8860b',
        navy: '#1a2744',
        olive: '#6b7c4d',
      },
    },
  },
  plugins: [],
}