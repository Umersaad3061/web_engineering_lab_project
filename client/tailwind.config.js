/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Outfit", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        brand: {
          blue: "#007AFF",
          teal: "#14B8A6",
          dark: "#1F2937",
        },
      },
    },
  },
  plugins: [],
};
