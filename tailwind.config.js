/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('nativewind/preset')],
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}', './providers/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#6C63FF',
          secondary: '#8A3FFC',
          electric: '#24C8FF',
          success: '#2DD686',
          warning: '#FFB347',
          danger: '#FF5D73',
          surfaceLight: '#F4F6FB',
          surfaceDark: '#050B16',
          border: '#1F2937',
        },
      },
      fontFamily: {
        space: 'SpaceGrotesk-Regular',
        'space-medium': 'SpaceGrotesk-Medium',
        'space-semibold': 'SpaceGrotesk-SemiBold',
        'space-bold': 'SpaceGrotesk-Bold',
      },
    },
  },
  plugins: [],
};
