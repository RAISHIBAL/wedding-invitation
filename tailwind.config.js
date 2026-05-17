/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palet Warna Adat Minang
        minang: '#800000',      // Merah Maroon (Utama)
        'minang-dark': '#5c0000', // Merah Gelap
        gold: '#FFD700',        // Emas Terang
        'gold-dark': '#B8860B', // Emas Gelap
        cream: '#FFF5E1',       // Krem Lembut (untuk background kartu)
        dark: '#1a1a1a',        // Hitam (untuk teks utama)
      },
      fontFamily: {
        great: ['"Great Vibes"', 'cursive'],
        playfair: ['"Playfair Display"', 'serif'],
        poppins: ['"Poppins"', 'sans-serif'],
      },
      backgroundImage: {
        'pattern': "url('https://www.transparenttextures.com/patterns/black-felt.png')", // Tekstur kain
      }
    },
  },
  plugins: [],
}