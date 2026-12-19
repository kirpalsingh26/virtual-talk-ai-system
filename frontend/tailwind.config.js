/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#e9fbef',
          100: '#cbf5d8',
          200: '#9ceab7',
          300: '#69de93',
          400: '#3fd074',
          500: '#25d366',
          600: '#1aa851',
          700: '#168443',
          800: '#146937',
          900: '#135630',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
}
