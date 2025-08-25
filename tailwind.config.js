// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-black': '#1a0000',
        maroon: '#800000',
        'glow-maroon': '#cc0000',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'scale(1)' },
          '33%': { transform: 'scale(1.2)' },
          '66%': { transform: 'scale(0.8)' },
          '100%': { transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        blob: 'blob 10s infinite',
        float: 'float 1.5s ease-in-out infinite',
      },
      backgroundImage: {
        'skills-gradient': 'linear-gradient(38.73deg, rgba(128, 0, 0, 0.15) 0%, rgba(128, 0, 0, 0) 50%), linear-gradient(141.27deg, rgba(26, 0, 0, 0) 50%, rgba(26, 0, 0, 0.15) 100%)',
      },
      boxShadow: {
        'maroon-glow': '0 0 10px rgba(204, 0, 0, 0.7), 0 0 20px rgba(204, 0, 0, 0.5), 0 0 30px rgba(204, 0, 0, 0.3)',
      },
    },
  },
  plugins: [],
};
