import { site } from './src/config/site.js';

/** Brand colours and fonts come from src/config/site.js. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: { xs: '420px', sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
    extend: {
      colors: {
        ...site.colors,
        // Tints derived from the five brand colours. Every text pairing used passes WCAG AA.
        cream: '#FFFBF1', // cards on butter
        line: '#E2D6B8', // hairlines on butter and cream
        muted: '#57564A', // secondary text on butter and cream
        'bay-2': '#1C3E48', // raised surfaces on bay
        'line-dark': '#2F5563', // hairlines on bay
        mist: '#B7CBCC', // secondary text on bay
        'dandelion-deep': '#E0A10A', // dandelion hover
        meadow: '#DCE7CF', // pale clover panels
        blush: '#F4E0CF', // pale clay panels
        alert: '#B42318', // errors on light
        'alert-soft': '#FFA28F', // errors on dark
      },
      fontFamily: {
        display: [`"${site.fonts.display}"`, 'Georgia', 'ui-serif', 'serif'],
        sans: [`"${site.fonts.body}"`, 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: { frame: '84rem', prose: '41rem' },
      letterSpacing: { tag: '0.16em' },
      fontSize: {
        poster: ['clamp(2.7rem, 6.6vw, 6.4rem)', { lineHeight: '0.98', letterSpacing: '-0.025em' }],
        headline: ['clamp(2.15rem, 4.4vw, 4.1rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        title: ['clamp(1.75rem, 3vw, 2.75rem)', { lineHeight: '1.08', letterSpacing: '-0.015em' }],
      },
      borderRadius: { tag: '14px' },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'none' } },
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        spray: {
          '0%': { transform: 'scale(0)', opacity: '0.95' },
          '70%': { opacity: '0.7' },
          '100%': { transform: 'scale(1)', opacity: '0' },
        },
        drift: { '0%,100%': { transform: 'translateY(0) rotate(var(--r,0deg))' }, '50%': { transform: 'translateY(-8px) rotate(var(--r,0deg))' } },
        pulse3: { '0%,100%': { opacity: '0.25' }, '50%': { opacity: '1' } },
      },
      animation: {
        rise: 'rise 0.65s cubic-bezier(0.2,0.8,0.2,1) both',
        fade: 'fade 0.25s ease-out both',
        spray: 'spray 0.95s cubic-bezier(0.2,0.7,0.3,1) both',
        drift: 'drift 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
