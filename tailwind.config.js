/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3B82F6',
          hover: '#2563EB',
          light: '#60A5FA',
          dark: '#1D4ED8',
        },
        'primary-logo': '#3B82F6',
        accent: {
          blue: '#60A5FA',
        },
        background: {
          light: '#FFFFFF',
          dark: '#020617',
        },
        surface: {
          light: '#ffffff',
          dark: '#0f172a',
        },
        card: {
          dark: '#162032',
        },
        border: {
          light: '#e5e7eb',
          dark: '#2d3748',
        },
        text: {
          light: '#1F2937',
          dark: '#E5E7EB',
        },
        nav: {
          hover: '#f97316',
        },
      },
      fontFamily: {
        sans: ["'Inter'", "'Plus Jakarta Sans'", 'system-ui', 'sans-serif'],
        display: ["'Merriweather'", "'Inter'", "'Plus Jakarta Sans'", 'system-ui', 'sans-serif'],
        body: ["'Inter'", "'Plus Jakarta Sans'", 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-glow': 'conic-gradient(from 90deg at 50% 50%, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'fadeIn': 'fadeIn 0.3s ease-in-out',
        'slideUp': 'slideUp 0.4s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

