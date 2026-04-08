/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      width: {
        '3/10': '30%',
        '7/10': '70%',
      },
      spacing: {
        '1/10': '10%',
      }
    },
  },
  plugins: [],
}
