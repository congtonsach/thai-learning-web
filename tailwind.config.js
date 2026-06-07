/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontSize: {
        '2.5xl': '1.75rem',
      },
    },
  },
  plugins: [],
};
