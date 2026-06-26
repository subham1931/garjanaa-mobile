/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        saffron: {
          DEFAULT: '#FF9933',
          dark: '#E8821A',
          light: '#FFB366',
          50: '#FFF4E6',
        },
        chakra: {
          navy: '#000080',
          blue: '#1A56C4',
        },
        india: {
          green: '#138808',
          'green-dark': '#0D6B05',
        },
        'dark-bg': '#0A0A0A',
        'dark-surface': '#111111',
        'dark-border': '#2F2F2F',
        'light-bg': '#FAFAFA',
        muted: '#6B7280',
      },
      fontFamily: {
        poppins: ['Poppins_700Bold', 'sans-serif'],
        'poppins-semibold': ['Poppins_600SemiBold', 'sans-serif'],
        inter: ['Inter_400Regular', 'sans-serif'],
        'inter-medium': ['Inter_500Medium', 'sans-serif'],
        'inter-semibold': ['Inter_600SemiBold', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
