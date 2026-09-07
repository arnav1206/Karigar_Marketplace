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
          dark: '#0F0C09',
          surface: '#17130E',
          card: '#1F1A14',
          border: '#3D3124',
          borderLight: '#5C4A37',
          gold: '#C99A45',
          brass: '#DDB158',
          brassDark: '#8C682A',
          terracotta: '#BC5434',
          terracottaDark: '#8A361E',
          patina: '#3E7366',
          patinaLight: '#5C9E8E',
          parchment: '#F4EBD9',
          parchmentDark: '#E4D5BE',
          leather: '#4A3320',
          ink: '#0C0A08'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        serif: ['Cinzel', 'Playfair Display', 'Georgia', 'serif'],
        display: ['Cinzel Decorative', 'Cinzel', 'serif'],
        mono: ['Courier Prime', 'Courier New', 'monospace']
      }
    },
  },
  plugins: [],
};