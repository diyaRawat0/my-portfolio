/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(200 100% 50%)',
          light: 'hsl(200 100% 60%)',
          dark: 'hsl(200 100% 40%)',
        },
        background: {
          DEFAULT: 'hsl(220 25% 6%)',
          light: 'hsl(220 25% 10%)',
          dark: 'hsl(220 25% 2%)',
        },
        accent: {
          DEFAULT: 'hsl(180 100% 45%)',
          light: 'hsl(180 100% 55%)',
          dark: 'hsl(180 100% 35%)',
        },
        surface: {
          DEFAULT: 'hsl(220 25% 8%)',
          light: 'hsl(220 25% 12%)',
          dark: 'hsl(220 25% 4%)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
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
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(34, 211, 238, 0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(34, 211, 238, 0.8)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(34, 211, 238, 0.3)',
        'glow-lg': '0 0 40px rgba(34, 211, 238, 0.4)',
        'glow-xl': '0 0 60px rgba(34, 211, 238, 0.5)',
      },
    },
  },
  plugins: [],
}
