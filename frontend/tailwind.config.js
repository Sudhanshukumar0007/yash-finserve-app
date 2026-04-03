/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brown: { DEFAULT: '#5C3D2E', dark: '#3A2417', light: '#8B6150' },
        gold: { DEFAULT: '#C9A84C', light: '#E8C97A', dark: '#A07830' },
        cream: { DEFAULT: '#F7F3EE', dark: '#EDE5DA' }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}
