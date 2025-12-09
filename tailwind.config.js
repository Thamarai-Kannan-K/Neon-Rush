/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        lilac: {
          100: "#f5e9ff",
          200: "#ebd4ff",
          300: "#d9afff",
          400: "#c28aff",
          500: "#a55cff",
          600: "#8b3dff",
          700: "#7124e6",
          800: "#5919b8",
          900: "#3f0f82",
        }
      }
    }

  },
  plugins: [],
};
