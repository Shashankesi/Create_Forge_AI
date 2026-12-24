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
        brand: {
          50: '#F5F3FF',
          100: '#E0E7FF',
          200: '#C4B5FD',
          300: '#A78BFA',
          400: '#8B74F0',
          500: '#6D5AE6',
          600: '#5B46D9',
          700: '#4936BC',
          800: '#392B94',
          900: '#312E81',
          950: '#11152B',
        },
        forge: {
          indigo: '#312E81',
          violet: '#6D5AE6',
          lavender: '#A78BFA',
          softPurple: '#C4B5FD',
          navy: '#11152B',
          lavenderBg: '#F5F3FF',
          mutedBlue: '#E0E7FF',
          softPink: '#F5D0FE',
          cyan: '#67E8F9',
        },
        dark: {
          bg: '#11152B',
          surface: '#161B36',
          card: '#1C2244',
          border: '#2B335E',
          muted: '#8B95C9',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-violet': '0 0 40px -8px rgba(109, 90, 230, 0.35)',
        'glow-cyan': '0 0 36px -10px rgba(103, 232, 249, 0.35)',
        'glow-pink': '0 0 36px -10px rgba(245, 208, 254, 0.45)',
        'glass-light': '0 12px 40px -12px rgba(49, 46, 129, 0.14)',
        'glass-dark': '0 16px 48px -12px rgba(5, 8, 24, 0.65)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'float-reverse': 'floatReverse 7s ease-in-out infinite',
        'gradient-shift': 'gradientShift 12s ease infinite',
        'shimmer': 'shimmer 2.6s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0)' },
          '50%': { transform: 'translate3d(0, 9px, 0)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
};
