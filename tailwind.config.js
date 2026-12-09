/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bone: '#F8F7F4',
        'bone-warm': '#EFECE6',
        'bone-deep': '#E5E0D7',
        charcoal: '#121212',
        obsidian: '#181715',
        'obsidian-soft': '#201E1C',
        graphite: '#1F1E1C',
        'graphite-muted': '#5A5650',
        copper: '#B87333',
        'copper-dark': '#965B24',
        'amber-gold': '#C59B5F',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Manrope"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.22em',
        wideplus: '0.16em',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
