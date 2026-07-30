/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: 'var(--color-bg)',
          bgEnd: 'var(--color-bg-end)',
          accent: 'var(--color-accent)',
          text: 'var(--color-text)',
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
