/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          50: '#f9fafb',
          100: '#f3f4f6',
          900: '#111827',
          950: '#030712',
        },
        brand: {
          primary: '#ff6b35',
          secondary: '#004e89',
          accent: '#f7931e',
          light: '#f0ede5',
        },
      },
      fontFamily: {
        'sans': ['DM Sans', 'sans-serif'],
        'serif': ['DM Serif Display', 'serif'],
        'display': ['Bebas Neue', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
