/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'near-black': '#0A0A0A',
        cream: '#F2F0EB',
        'electric-blue': '#1A6FFF',
        'acid-yellow': '#EDFF00',
        'hot-red': '#CC3300',
        pink: '#FF44AA',
        purple: '#AA44FF',
        green: '#00CC66',
        orange: '#FF6600',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        flicker: {
          '0%, 92%, 100%': { transform: 'skewX(0deg)' },
          '94%': { transform: 'skewX(-2deg)' },
          '96%': { transform: 'skewX(1.5deg)' },
          '98%': { transform: 'skewX(0deg)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.3 },
        },
      },
      animation: {
        flicker: 'flicker 6s ease-in-out infinite',
        blink: 'blink 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
