/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        bangers: ['"Bangers"', 'cursive'],
        manga: ['"Noto Serif"', 'serif'],
      },
      colors: {
        paper: '#f5f0e8',
        ink: '#0a0a0a',
      },
      boxShadow: {
        'manga': '4px 4px 0px #0a0a0a',
      }
    },
  },
  plugins: [],
}
