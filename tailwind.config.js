/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        heavenly: {
          50: '#FDFBF7',
          100: '#F8F4EA',
          200: '#EFE7D1',
          300: '#E4D5B3',
          400: '#D5C092',
          500: '#C6AA71',
          600: '#B29152',
          700: '#93733E',
          800: '#7B5E35',
          900: '#694E2F',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        script: ['Great Vibes', 'cursive'],
      }
    },
  },
  plugins: [],
}
