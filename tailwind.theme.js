// Loaded by src/index.css. The values for each theme are in that file too.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Kanit', 'sans-serif'] },
      colors: {
        page: token('page'),
        card: token('card'),
        ink: token('ink'),
        panel: token('panel'),
        'panel-ink': token('panel-ink'),
        feature: token('feature'),
        'feature-ink': token('feature-ink'),
      },
    },
  },
  plugins: [],
};
