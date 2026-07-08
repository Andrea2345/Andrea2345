/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        papaya: {
          DEFAULT: '#FF8000',
          light: '#FFA24D',
          dark: '#CC6600',
        },
        ink: {
          DEFAULT: '#0B0B0D',
          soft: '#141417',
        },
      },
      fontFamily: {
        display: ['"Archivo Black"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 18s linear infinite',
        'marquee-slow': 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
}
