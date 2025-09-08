/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#e11d48",
          50:  "#ffe4e9",
          100: "#ffccd4",
          200: "#ff99a9",
          300: "#ff6680",
          400: "#ff3366",
          500: "#e11d48",
          600: "#be173c",
          700: "#961130",
          800: "#6e0c24",
          900: "#470618"
        },
      },
    },
  },
  plugins: [],
};
