/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#5B82FF",
        secondary: "#FF8040",
        bg: "#121212",
      },
    },
  },
  plugins: [],
};
