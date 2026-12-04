/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
        serif: ['"Noto Serif SC"', '"Source Serif Pro"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        hand: ['"Caveat"', '"Kalam"', '"Ma Shan Zheng"', 'cursive'],
      },
      colors: {
        paper: {
          50: '#fefdf9',
          100: '#fcfaf2',
          200: '#f8f4e3',
          300: '#f3ecd4',
          400: '#e8dcc0',
        },
        ink: {
          900: '#1a1814',
          800: '#2d2a24',
          700: '#3d3a32',
          600: '#5c5850',
          500: '#7a766c',
          400: '#9a968c',
        },
        accent: {
          DEFAULT: '#c2410c',
          light: '#ea580c',
          dark: '#9a3412',
        },
        highlight: {
          red: '#fca5a5',
          yellow: '#fde68a',
          green: '#86efac',
          blue: '#93c5fd',
          pink: '#f9a8d4',
        },
        sticky: {
          yellow: '#fef3c7',
          pink: '#fce7f3',
          blue: '#dbeafe',
          green: '#dcfce7',
          orange: '#ffedd5',
        },
      },
      boxShadow: {
        'paper': '2px 2px 0px rgba(0,0,0,0.08), 4px 4px 12px rgba(0,0,0,0.06)',
        'paper-hover': '4px 4px 0px rgba(0,0,0,0.1), 8px 8px 20px rgba(0,0,0,0.08)',
        'sticky': '3px 3px 8px rgba(0,0,0,0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'scribble-in': 'scribbleIn 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1deg)' },
          '50%': { transform: 'translateY(-8px) rotate(1deg)' },
        },
        scribbleIn: {
          '0%': { 'stroke-dashoffset': '100', opacity: '0' },
          '100%': { 'stroke-dashoffset': '0', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
