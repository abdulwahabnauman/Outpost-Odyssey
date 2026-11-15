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
        space: {
          950: '#030712',
          900: '#060B18',
          850: '#0B132B',
          800: '#111D4A',
          700: '#1C2E6A',
          600: '#28428E',
          500: '#3A5EB8',
        },
        lunar: {
          light: '#E2E8F0',
          cyan: '#38BDF8',
          glow: '#0EA5E9',
          surface: '#1E293B',
          dark: '#0F172A',
        },
        mars: {
          red: '#E15535',
          dust: '#C2410C',
          glow: '#FB923C',
          surface: '#2A1713',
          dark: '#1A0C0A',
        },
        status: {
          healthy: '#10B981',
          warning: '#F59E0B',
          critical: '#F97316',
          danger: '#EF4444',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        pulseSlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        }
      },
      animation: {
        'pulse-slow': 'pulseSlow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
        'scan': 'scanline 8s linear infinite',
      }
    },
  },
  plugins: [],
}

