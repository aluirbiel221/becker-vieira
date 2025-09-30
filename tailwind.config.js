/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './components/**/*.{html,js}',
    './pages/**/*.{html,js}',
    './index.html',
  ],
  theme: {
    extend: {

      backgroundImage: {
        "home": "url('/assets/teste6.png')",
        "home2": "url('/assets/bg-edificio.jpg')",
        "home4": "url('/assets/bg-home4.jpg')",
        "home5": "url('/assets/bg-home5.jpg')"
        
      }
    },
  },
  plugins: [],
}
