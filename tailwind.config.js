/** Brand colours live here. Change these values to re-theme the whole site. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#effaf8', 100: '#d6f1ec', 200: '#aee2d9', 300: '#7ccdc1', 400: '#4cb2a6',
          500: '#319790', 600: '#237a76', 700: '#1f6260', 800: '#1d4e4e', 900: '#0f3b3d', 950: '#08282b',
        },
        sage: {
          50: '#f4f8f1', 100: '#e5eedd', 200: '#cbddbd', 300: '#a9c692', 400: '#86ab6b',
          500: '#678f4c', 600: '#507239', 700: '#3f592f', 800: '#344829', 900: '#2c3c25',
        },
        cream: { 50: '#fffdf9', 100: '#fbf7ef', 200: '#f5eddc', 300: '#ecdfc4' },
        ink: { 900: '#14292b', 700: '#35494b', 500: '#5f7274', 300: '#a3b2b3' },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(15, 59, 61, 0.18)',
        lift: '0 20px 45px -18px rgba(15, 59, 61, 0.30)',
      },
      keyframes: {
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(12px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        pop: { '0%': { opacity: 0, transform: 'scale(.96)' }, '100%': { opacity: 1, transform: 'scale(1)' } },
      },
      animation: { fadeUp: 'fadeUp .5s ease both', pop: 'pop .2s ease both' },
    },
  },
  plugins: [],
};
