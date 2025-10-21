/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary - Magenta Wine #920738 (COLOR PRINCIPAL)
        primary: {
          50: '#fce7f0',
          100: '#f9cfe0',
          200: '#f5b0d0',
          300: '#ef8ab8',
          400: '#e666a0',
          500: '#d946a0',
          600: '#b01f5f',
          700: '#a91d5a',
          800: '#920738', // ← COLOR BASE
          900: '#7a0530',
          950: '#500724',
        },
        // Secondary - Rosa más cálido (complemento)
        secondary: {
          50: '#fce7f0',
          100: '#f8d0e0',
          200: '#f3b0cf',
          300: '#ec8ab8',
          400: '#e4659f',
          500: '#d9468a',
          600: '#c02970',
          700: '#a91d5a',
          800: '#920738',
          900: '#7a0530',
          950: '#4a0420',
        },
        // Accent - Magenta brillante (acento vibrante)
        accent: {
          50: '#fde8f3',
          100: '#fbd0e6',
          200: '#f7a3ce',
          300: '#f370b3',
          400: '#ed4698',
          500: '#d946a0',
          600: '#c02a85',
          700: '#a91d6a',
          800: '#920738',
          900: '#730529',
          950: '#500520',
        },
        // Vintage - Tonos cálidos de rosa (tonos vintage)
        vintage: {
          50: '#fde8f1',
          100: '#fbd1e3',
          200: '#f7a5c8',
          300: '#f277ab',
          400: '#ec4d8e',
          500: '#d9467d',
          600: '#b01f5f',
          700: '#a91d5a',
          800: '#920738',
          900: '#7a0530',
        },
        // Dark mode optimized background - Magenta Dark Tint
        dark: {
          DEFAULT: '#1a0510', // Dark con tinte magenta
          lighter: '#2d0a1f',
          card: '#3a1228',
          elevated: '#4a1530',
        },
        // Semantic colors for both modes
        success: {
          light: '#10b981',
          dark: '#34d399',
        },
        warning: {
          light: '#f59e0b',
          dark: '#fbbf24',
        },
        danger: {
          light: '#ef4444',
          dark: '#f87171',
        },
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        '3xl': '40px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in-down': 'fadeInDown 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'slide-in-left': 'slideInLeft 0.5s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(-50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(146, 7, 56, 0.5), 0 0 10px rgba(217, 70, 160, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(146, 7, 56, 0.8), 0 0 30px rgba(217, 70, 160, 0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(146, 7, 56, 0.15)',
        'glass-lg': '0 12px 48px 0 rgba(146, 7, 56, 0.25)',
        'glow-sm': '0 0 10px rgba(146, 7, 56, 0.5)',
        'glow-md': '0 0 20px rgba(217, 70, 160, 0.6)',
        'glow-lg': '0 0 30px rgba(217, 70, 160, 0.7)',
        'vintage': '0 4px 20px rgba(146, 7, 56, 0.3), 0 0 40px rgba(217, 70, 160, 0.2)',
      },
    },
  },
  plugins: [],
}
