/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C53030',
          light: '#FEB2B2',
          hover: '#E53E3E',
          accent: '#FC8181',
          bg: '#FFF5F5',
        },
        card: '#FFFFFF',
        text: {
          dark: '#1A202C',
          muted: '#718096',
        },
        border: {
          light: '#FED7D7',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
        btn: '8px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 2px 12px rgba(197, 48, 48, 0.08)',
      }
    },
  },
  plugins: [],
}
