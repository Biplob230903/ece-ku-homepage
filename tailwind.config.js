/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
    },
    extend: {
      colors: {
        primary: {
          50: '#EAF1F8',
          100: '#CBDDEC',
          500: '#144A82',
          700: '#0E3A66',
          900: '#0B3D6E',
          950: '#0A1420',
        },
        accent: {
          teal: '#0E9C97',
          amber: '#F2A93B',
        },
        neutral: {
          50: '#F7F9FB',
          100: '#EDF1F5',
          200: '#E2E6EA',
          300: '#CBD2DB',
          400: '#8A93A3',
          500: '#5A6474',
          700: '#333D4B',
          800: '#1F2733',
          900: '#1C2530',
        },
      },
      fontFamily: {
        display: ['"Sora"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1440px',
      },
      boxShadow: {
        soft: '0 2px 8px rgba(16, 24, 40, 0.06)',
        elevated: '0 12px 32px rgba(16, 24, 40, 0.12)',
        glass: '0 8px 32px rgba(0, 0, 0, 0.18)',
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'bounce-slow': 'bounce-slow 1.8s ease-in-out infinite',
        'fade-in': 'fade-in 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
}
