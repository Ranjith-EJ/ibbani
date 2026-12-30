/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          DEFAULT: '#2C1E16',
          light: '#453227',
          dark: '#1A110C',
        },
        forest: {
          DEFAULT: '#2E473B',
          light: '#3E5F4F',
          dark: '#1A2D24',
          deep: '#13221B',
        },
        sage: {
          DEFAULT: '#5E7868',
          soft: '#EBF0EC',
          mist: '#D7E2DA',
        },
        terracotta: {
          DEFAULT: '#C86D51',
          light: '#DE8B70',
          dark: '#AD573D',
        },
        mist: {
          DEFAULT: '#F8F6F2',
          warm: '#F1ECE2',
        },
        sand: '#E4DDD1',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 34px -12px rgba(26, 45, 36, 0.10)',
        elevated: '0 24px 55px -15px rgba(26, 17, 12, 0.22)',
        moss: '0 20px 50px -15px rgba(19, 34, 27, 0.28)',
      },
    },
  },
  plugins: [],
}
