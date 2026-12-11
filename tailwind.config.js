/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#F5F8F6',
          100: '#E8EFEA',
          200: '#D4E2D9',
          300: '#B8CFC2',
          400: '#8FB5A0',
          500: '#5F9578',
          600: '#42785D',
          700: '#2D5A46',
          800: '#244838',
          900: '#1B362A',
          950: '#0F2018'
        },
        ivory: {
          50: '#FFFFFF',
          100: '#FCFBF7',
          200: '#F7F5EE',
          300: '#EEEADE',
          400: '#E1DBCB'
        },
        charcoal: {
          800: '#2C3A35',
          900: '#192520',
          950: '#0F1714'
        }
      },
      fontFamily: {
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      boxShadow: {
        'soft-card': '0 10px 40px -10px rgba(45, 90, 70, 0.08), 0 2px 10px -2px rgba(45, 90, 70, 0.04)',
        'stacked-1': '0 -6px 20px -4px rgba(45, 90, 70, 0.06)',
        'stacked-2': '0 -14px 28px -6px rgba(45, 90, 70, 0.05)',
        'pill': '0 2px 8px -2px rgba(45, 90, 70, 0.12)'
      }
    },
  },
  plugins: [],
}
