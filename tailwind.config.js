/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Verde profundo de Mata Atlantica
        mata: {
          950: '#0A1410',
          900: '#0F1E17',
          800: '#16301F',
          700: '#1F4230',
          600: '#2C5740',
          500: '#3C6B52',
        },
        // Pedra
        pedra: {
          700: '#6E6A61',
          500: '#8C8579',
          300: '#B9B2A5',
        },
        // Madeira
        madeira: {
          700: '#5A4230',
          500: '#8A6A46',
          300: '#B08F68',
        },
        // Agua do riacho
        agua: {
          600: '#4B7A75',
          400: '#7FA9A2',
          200: '#B7CFCB',
        },
        // Neutros quentes
        areia: {
          50: '#FAF8F3',
          100: '#F4F0E8',
          200: '#E8E1D5',
          300: '#D8CFC0',
          400: '#C2B7A4',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'Cambria', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['var(--font-display)', 'Impact', 'Arial Narrow', 'sans-serif'],
      },
      fontSize: {
        // Escala com respiro: titulos grandes, texto curto
        'display-sm': ['clamp(2.2rem, 6vw, 3.2rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(2.8rem, 8vw, 4.5rem)', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(3.2rem, 11vw, 6.5rem)', { lineHeight: '0.98', letterSpacing: '-0.03em' }],
      },
      maxWidth: {
        prose: '62ch',
        measure: '46ch',
      },
      spacing: {
        section: 'clamp(5rem, 12vh, 9rem)',
      },
      transitionTimingFunction: {
        calm: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      },
      keyframes: {
        'fade-rise': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-breath': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.5' },
          '50%': { transform: 'scale(1.06)', opacity: '0.75' },
        },
        'line-draw': {
          '0%': { transform: 'scaleX(0)', opacity: '0' },
          '100%': { transform: 'scaleX(1)', opacity: '1' },
        },
        'sun-rise': {
          '0%': { opacity: '0.35', transform: 'translate(-50%, -46%) scale(0.86)' },
          '100%': { opacity: '1', transform: 'translate(-50%, -50%) scale(1)' },
        },
      },
      animation: {
        'fade-rise': 'fade-rise 1.1s cubic-bezier(0.22, 0.61, 0.36, 1) both',
        'slow-breath': 'slow-breath 11s ease-in-out infinite',
        'line-draw': 'line-draw 0.9s cubic-bezier(0.22, 0.61, 0.36, 1) both',
        'sun-rise': 'sun-rise 1.4s cubic-bezier(0.22, 0.61, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
