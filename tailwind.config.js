/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F0F4FE',
          100: '#DCE6FC',
          200: '#C0D2FA',
          300: '#95B4F7',
          400: '#658DF2',
          500: '#3B68E9',
          600: '#1E3A8A', // Deep Blue requested
          700: '#182C6D',
          800: '#142252',
          900: '#101B3F',
        },
        secondary: {
          50: '#FEF8E7',
          100: '#FDF0CD',
          200: '#FBE09B',
          300: '#FAD169',
          400: '#F8C137',
          500: '#F59E0B', // Amber requested
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
          900: '#78350F',
        },
        lightbg: '#F5F6FA', // Background requested
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}


