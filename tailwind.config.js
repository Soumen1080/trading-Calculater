/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        profit: '#00C853',
        loss: '#FF3D00',
        brand: '#1565C0',
        surface: {
          light: '#F8F9FA',
          dark: '#0F172A',
        },
        card: {
          light: '#FFFFFF',
          dark: '#1E293B',
        },
      },
      borderRadius: {
        xl2: '16px',
        xl3: '24px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 20px rgba(0,0,0,0.08)',
        'card-dark': '0 2px 20px rgba(0,0,0,0.3)',
      },
    },
  },
  plugins: [],
}
