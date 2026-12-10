/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Atkinson Hyperlegible"', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        aveia: '#F4EDE1',
        papel: '#FFFDF8',
        linha: '#DCCFBA',
        cafe: { DEFAULT: '#2B1D18', suave: '#4A3A33' },
        vinho: { DEFAULT: '#5E1F28', noite: '#3E0F17', rose: '#EAD6D3', claro: '#7A2A35' },
        oliva: { DEFAULT: '#5F5B33', musgo: '#3F3D22', clara: '#E6E4CF', claro: '#76713F' },
        azul: { sereno: '#A9C1D4', nevoa: '#D9E4EE', profundo: '#2F4A5E' },
        madeira: '#8A4B2A',
        dourado: '#B8995A',
      },
      borderRadius: {
        card: '22px',
      },
      maxWidth: {
        leitura: '70ch',
      },
      animation: {
        fadeIn: 'fadeIn 0.8s ease-out',
        slideUp: 'slideUp 0.8s ease-out',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
