/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ceylon: {
          DEFAULT: '#0F3D3E',
          deep: '#0A2B2C',
          light: '#175455',
        },
        sand: {
          DEFAULT: '#F6EFE3',
          warm: '#EFE6D5',
        },
        gold: {
          DEFAULT: '#C8963E',
          light: '#DFB365',
          dark: '#A4782B',
        },
        cinnamon: {
          DEFAULT: '#B5532F',
          light: '#CC6B46',
          dark: '#8F3E20',
        },
        charcoal: {
          DEFAULT: '#1B1F1E',
          muted: '#4A514F',
        },
        mist: {
          DEFAULT: '#E8E1D2',
          dark: '#D7CEBC',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Noto Sans Sinhala"', 'system-ui', 'sans-serif'],
        serif: ['"Plus Jakarta Sans"', '"Noto Sans Sinhala"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', '"Noto Sans Sinhala"', 'system-ui', 'sans-serif'],
        sinhala: ['"Noto Sans Sinhala"', '"Inter"', 'sans-serif'],
      },
      borderRadius: {
        card: '1.25rem',
        panel: '1.75rem',
        arch: '2rem',
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(15, 61, 62, 0.12), 0 4px 12px -6px rgba(27, 31, 30, 0.06)',
        elevated:
          '0 24px 60px -18px rgba(15, 61, 62, 0.22), 0 8px 20px -8px rgba(27, 31, 30, 0.08)',
        gold: '0 12px 32px -10px rgba(200, 150, 62, 0.35)',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
