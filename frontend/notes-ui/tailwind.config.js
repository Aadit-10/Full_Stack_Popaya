/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '475px', // extra breakpoint for small mobile screens
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}
