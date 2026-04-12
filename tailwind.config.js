/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: '#06060a',
        deep: '#0d0d1a',
        surface: '#12121f',
        elevated: '#1a1a2e',
        'neon-cyan': '#00f5ff',
        'neon-lime': '#b4ff00',
        'neon-violet': '#9b00ff',
        'neon-pink': '#ff006e',
        'neon-amber': '#ffb800',
        'text-primary': '#f0f0ff',
        'text-secondary': '#8888aa',
        'text-muted': '#44445a',
      },
      fontFamily: {
        display: ['Syne', 'Clash Display', 'sans-serif'],
        mono: ['DM Mono', 'Space Mono', 'monospace'],
        serif: ['Instrument Serif', 'Lora', 'serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 245, 255, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(0, 245, 255, 0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
