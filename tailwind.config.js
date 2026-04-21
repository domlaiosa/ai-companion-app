
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        'navy': '#1B4965',
        'primary-blue': '#375D92',
        'sky-blue': '#5FA8D3',
        'ice-blue': '#B4CAE8',
        'coral': '#EE6C4D',
        'forest': '#2D6A4F',
        'near-black': '#1A1A2E',
        'warm-gray': '#6D73B0',
        'light-border': '#D1D5DB',
        'app-bg': '#F7F7F7',
        'blush': '#F9C4BA',
        'error-bg': '#FDF5F4',
      },
      fontFamily: {
        sans: ['Inter', 'Open Sans', 'sans-serif'],
      },
      borderRadius: {
        'btn': '10px',
        'card': '12px',
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        'nav': '0 -4px 6px -1px rgba(0, 0, 0, 0.05)',
        'overlay': '0 -8px 30px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
