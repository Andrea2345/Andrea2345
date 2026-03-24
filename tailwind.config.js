/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      keyframes: {
        soundwave: {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%':       { transform: 'scaleY(1.3)'  },
        },
      },
      animation: {
        soundwave: 'soundwave 0.75s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
