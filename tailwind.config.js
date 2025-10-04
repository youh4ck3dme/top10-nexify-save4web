/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(224, 36, 154)', // fuchsia-500
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      animation: {
        'pulse-line': 'pulse-line 2.5s infinite',
        'rotate': 'rotate 4s linear infinite',
        'draw-fingerprint': 'draw-fingerprint 2s ease-out forwards',
      },
      keyframes: {
        'pulse-line': {
          '0%, 100%': { transform: 'scaleY(0.5)', opacity: '0.5', transformOrigin: 'bottom' },
          '50%': { transform: 'scaleY(1)', opacity: '1', transformOrigin: 'bottom' },
        },
        'rotate': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'draw-fingerprint': {
          'to': { strokeDashoffset: '0' },
        },
      },
    },
  },
  plugins: [],
}