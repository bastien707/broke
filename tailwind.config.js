/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0f',
        surface: 'rgba(255,255,255,0.07)',
        border: 'rgba(255,255,255,0.1)',
        muted: 'rgba(255,255,255,0.4)',
      },
    },
  },
  plugins: [],
}
