import type { Config } from 'tailwindcss'

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f6f7f8',
          100: '#eceef1',
          200: '#d7dce2',
          300: '#b4bfcb',
          400: '#8aa0b2',
          500: '#6a849a',
          600: '#536a80',
          700: '#425465',
          800: '#384553',
          900: '#2d3742',
          950: '#1a202c'
        },
        accent: {
          500: '#6fb1a4',
          600: '#579e90',
          700: '#3e8677'
        }
      }
    }
  },
  plugins: []
} satisfies Config
