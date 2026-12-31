import tailwindScrollbar from 'tailwind-scrollbar';

const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: token('brand'),
        orange: { DEFAULT: token('orange') },
        yellow: { DEFAULT: token('yellow') },
        ink: token('ink'),
        paper: token('paper'),
      },
      fontFamily:{
        'sans':['Inter', 'sans-serif']
      }
    },
  },
  plugins: [tailwindScrollbar],
} 