/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'green-50': '#f0fdf4',
        'green-100': '#dcfce7',
        'green-600': '#15803d',
        'green-700': '#166534',
        'green-800': '#14532d',
        'green-900': '#1a3c34',
      },
    },
  },
  plugins: [],
};