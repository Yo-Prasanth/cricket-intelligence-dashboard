/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,css}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0B132B',
          card: '#1C2541',
          panel: '#222E50',
          orange: '#FF7A00', // Orange Cap
          purple: '#8B5CF6', // Purple Cap
          cyan: '#00F2FE',   // Cyan highlights
          emerald: '#10B981', // Win color / Good stats
          rose: '#F43F5E',    // Loss color / Out
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 242, 254, 0.05)',
        'glass-hover': '0 8px 32px 0 rgba(0, 242, 254, 0.15)',
        'orange-glow': '0 0 15px rgba(255, 122, 0, 0.3)',
        'purple-glow': '0 0 15px rgba(139, 92, 246, 0.3)',
        'cyan-glow': '0 0 15px rgba(0, 242, 254, 0.3)',
      }
    },
  },
  safelist: [{ pattern: /bg-brand-.*/ }],
}
