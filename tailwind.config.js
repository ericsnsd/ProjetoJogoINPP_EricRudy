/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        pantanal: {
          // Verdes do mato e da água parada
          deep: '#1a2418',
          forest: '#2d3a26',
          moss: '#3f5236',
          sage: '#7a8a6a',
          // Terras e barros
          clay: '#c9622f',
          terracotta: '#a04a25',
          ochre: '#d4a23c',
          sand: '#e8d5a8',
          // Papel envelhecido e creme
          paper: '#f4ecd8',
          parchment: '#ebe0c4',
          // Águas e céu
          river: '#2d5d6e',
          sky: '#7ba9b8',
          // Acentos vibrantes (penas)
          arara: '#1e6091',
          tucano: '#f2a30f',
          sunset: '#d4502d',
          // Tinta e texto
          ink: '#1a1410',
          coffee: '#3d2f24',
        },
      },
      fontFamily: {
        // 100% pixel art — Press Start 2P para títulos/labels (blocky)
        // e VT323 para corpo de texto 
        display: ['"Press Start 2P"', '"Courier New"', 'monospace'],
        body: ['"VT323"', '"Courier New"', 'monospace'],
        mono: ['"VT323"', '"Courier New"', 'monospace'],
        pixel: ['"Press Start 2P"', '"Courier New"', 'monospace'],
      },
      boxShadow: {
        card: '0 8px 32px -8px rgba(26, 20, 16, 0.4), 0 2px 6px -2px rgba(26, 20, 16, 0.3)',
        'card-glow': '0 0 0 3px #d4a23c, 0 12px 40px -8px rgba(212, 162, 60, 0.6), 0 4px 12px -2px rgba(26, 20, 16, 0.4)',
        'card-correct': '0 0 0 3px #7a8a6a, 0 12px 40px -8px rgba(122, 138, 106, 0.6)',
        'card-wrong': '0 0 0 3px #d4502d, 0 12px 40px -8px rgba(212, 80, 45, 0.5)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 0.8s ease-in-out',
        'shake': 'shake 0.5s ease-in-out',
        'sound-wave': 'soundWave 1.2s ease-out infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'pixel-blink': 'blink 1s steps(2, start) infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(212, 162, 60, 0)' },
          '50%': { transform: 'scale(1.06)', boxShadow: '0 0 0 12px rgba(212, 162, 60, 0)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%, 60%': { transform: 'translateX(-8px)' },
          '40%, 80%': { transform: 'translateX(8px)' },
        },
        soundWave: {
          '0%': { transform: 'scale(0.8)', opacity: '0.7' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          'to': { visibility: 'hidden' },
        },
      },
    },
  },
  plugins: [],
};
