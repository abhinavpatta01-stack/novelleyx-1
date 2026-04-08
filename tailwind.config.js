/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#000000',
        accent1: '#D4AF37', /* Metallic Gold */
        accent2: '#8A2BE2', /* Soft Violet / Neon Purple */
      },
      fontFamily: {
        sans: ['"General Sans"', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
        'glow-gradient': 'linear-gradient(135deg, rgba(212, 175, 55, 0.2) 0%, rgba(138, 43, 226, 0.2) 100%)',
      },
      boxShadow: {
        'glass-inset': 'inset 0 0 20px rgba(255, 255, 255, 0.05)',
        'glow-accent': '0 0 20px rgba(212, 175, 55, 0.4), 0 0 40px rgba(212, 175, 55, 0.2)',
      }
    },
  },
  plugins: [],
}
