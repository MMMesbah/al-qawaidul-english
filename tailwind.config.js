/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        mushaf: {
          paper: '#fdfcf8',
          card: '#ffffff',
          emerald: '#14532d',
          emeraldHover: '#166534',
          gold: '#b45309',
          goldLight: '#fef3c7',
          goldBorder: '#e5cfa3',
          sage: '#f2f7f4',
          sageBorder: '#cfe0d5',
          warm: '#faf6ec',
          ink: '#1c2421',
          muted: '#4b5c53',
          nightBg: '#0b1512',
          nightCard: '#11211c',
          nightSurface: '#162b24',
          nightWarm: '#1c281e',
          nightBorder: '#244237',
          nightGold: '#f59e0b',
          nightIvory: '#f3f1e9',
          nightMuted: '#a7bdb3'
        }
      },
      fontFamily: {
        sans: ['"Noto Sans Bengali"', '"Inter"', 'system-ui', 'sans-serif'],
        serif: ['"Noto Serif Bengali"', 'serif'],
        en: ['"Inter"', '"Noto Sans Bengali"', 'sans-serif']
      }
    }
  },
  plugins: []
};
