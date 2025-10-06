/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#000052", // brand blue
          dark: "#06294d", // optional darker shade for hover
          light: "#0a447a", // optional lighter shade
        },
      },
    },
  },
  plugins: [],
};
