/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#16302B',      // deep teal-black — primary text & headers
        board: '#E8DDC8',    // warm sand — page background (corkboard)
        panel: '#FBF8F1',    // lighter card surface
        rust: '#C2542D',     // burnt orange — primary accent, CTAs
        gold: '#C9A227',     // muted gold — pins, highlights
        sage: '#6B8F71',     // muted sage — secondary accent
        line: '#D8CBAE',     // hairline borders
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 0 rgba(22,48,43,0.06), 0 6px 16px -8px rgba(22,48,43,0.25)',
        pin: '0 2px 4px rgba(22,48,43,0.35)',
      },
    },
  },
  plugins: [],
};
