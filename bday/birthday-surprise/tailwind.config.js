/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'baby-pink': '#FFD6E7',
        'soft-rose': '#FFC1D6',
        'lavender': '#E6D9F7',
        'sky-accent': '#CDEBFF',
        'heart-red': '#FF5C8A',
        'cream': '#FFF6FA',
      },
      fontFamily: {
        cute: ['"Quicksand"', '"Poppins"', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      keyframes: {
        floatUp: {
          '0%': { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(-110vh) translateX(20px) rotate(20deg)', opacity: '0' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0.5)' },
          '50%': { opacity: '1', transform: 'scale(1.1)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,92,138,0.35), 0 0 40px rgba(255,92,138,0.15)' },
          '50%': { boxShadow: '0 0 32px rgba(255,92,138,0.6), 0 0 60px rgba(255,92,138,0.3)' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
      },
      animation: {
        floatUp: 'floatUp linear infinite',
        sparkle: 'sparkle ease-in-out infinite',
        glowPulse: 'glowPulse 2.4s ease-in-out infinite',
        bob: 'bob 3s ease-in-out infinite',
        sway: 'sway 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
