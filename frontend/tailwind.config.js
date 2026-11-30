/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '480px',
      'sm': '640px',
      'md': '750px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        brand: {
          50: '#fff1f5',
          100: '#ffe4ec',
          200: '#fecdd9',
          300: '#fda4ba',
          400: '#fb7195',
          500: '#e80158',
          600: '#d0014f',
          700: '#ad0042',
          800: '#90043b',
          900: '#7a0836',
          950: '#4c0522',
          soft: '#f4f4f5',
          ink: '#09090b',
          'ink-2': '#27272a',
          mute: '#71717a',
          hairline: '#e4e4e7',
          surface: '#ffffff',
          sale: '#ef4444',
          accent: '#ffffff'
        },
        primary: {
          50: '#fff1f5',
          100: '#ffe4ec',
          200: '#fecdd9',
          300: '#fda4ba',
          400: '#fb7195',
          500: '#e80158',
          600: '#d0014f',
          700: '#ad0042',
          800: '#90043b',
          900: '#7a0836',
          950: '#4c0522',
        }
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace']
      },
      borderRadius: {
        'card': '14px',
        'tile': '20px'
      }
    },
  },
  plugins: [],
}
