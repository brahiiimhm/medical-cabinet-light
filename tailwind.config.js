/**
 * Token colours read CSS variables set by src/utils/theme.ts.
 * Opacity modifiers (bg-bg/80, border-accent/40) use color-mix so the theme
 * stays a single source of truth.
 */
const token = (name) => ({ opacityValue }) =>
  opacityValue === undefined
    ? `var(--color-${name})`
    : `color-mix(in srgb, var(--color-${name}) calc(${opacityValue} * 100%), transparent)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        'bg-alt': token('bg-alt'),
        surface: token('surface'),
        raised: token('raised'),
        accent: token('accent'),
        'accent-ink': token('accent-ink'),
        'accent-soft': token('accent-soft'),
        'accent-border': token('accent-border'),
        text: token('text'),
        body: token('body'),
        muted: token('muted'),
        'muted-strong': token('muted-strong'),
        border: token('border'),
        'border-strong': token('border-strong'),
      },
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
        arabic: 'var(--font-arabic)',
      },
      maxWidth: {
        shell: '76rem',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translate3d(0, 16px, 0)' },
          to: { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
