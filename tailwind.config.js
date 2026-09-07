/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        karigar: {
          dark: '#0B0F17',
          surface: '#121826',
          card: '#1B2337',
          border: '#2A364F',
          gold: '#D97706',
          amber: '#F59E0B',
          saffron: '#FF6B00',
          terracotta: '#E05A47',
          teal: '#0D9488',
          accent: '#FF8A00'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Cinzel', 'Playfair Display', 'Georgia', 'serif']
      }
    },
  },
  plugins: [],
};