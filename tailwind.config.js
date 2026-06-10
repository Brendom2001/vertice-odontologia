/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        petrol: '#0E3A3F',
        'petrol-deep': '#082A2E',
        ivory: '#F7F4EE',
        'ivory-alt': '#EFEAE0',
        copper: '#B5764A',
        'copper-light': '#D9A47C',
        ink: '#1C2526',
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"Outfit"', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.15em',
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
    },
  },
  plugins: [],
}
