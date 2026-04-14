/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        primary: {
          50:  '#f5f3ff',
          100: '#ede9fe',
          600: '#4c1d95',
          700: '#3b1579',
          800: '#2e1065',
          900: '#1e0a45',
        },
        gold: {
          400: '#d4af37',
          500: '#b8960c',
        },
      },
    },
  },
  plugins: [],
}
