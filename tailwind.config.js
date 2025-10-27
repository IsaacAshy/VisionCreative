/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'anton': ['Anton SC', 'sans-serif'],
      },
      backgroundImage: {
        'wavy-divider': "url('/wave.svg')",
      }
    },
  },
  plugins: [],
}


