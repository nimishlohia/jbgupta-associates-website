/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0B1F3A',
          navyDark: '#071529',
          navyLight: '#132D52',
          emerald: '#0F766E',
          emeraldDark: '#115E59',
          emeraldLight: '#14B8A6',
          gold: '#C9963B',
          goldDark: '#A67824',
          goldLight: '#EAB308',
          sky: '#38BDF8',
          plum: '#1C2541',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
