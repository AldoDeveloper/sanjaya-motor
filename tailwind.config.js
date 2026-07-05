/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Daftarkan nama kelas kustom untuk Playfair Display
        playfair: ['var(--font-playfair)', 'serif'],
      },
    },
  },
  plugins: [],
}
