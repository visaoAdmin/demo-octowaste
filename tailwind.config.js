/** @type {import('tailwindcss').Config} */

module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2E6A44',
        tertiary: '#181D18',
        tertiaryLight: '#414942',
        backgroundprimary: '#EBEFE8',
        selectedprimary: '#D2E8D4',
        textprimary: '#4F6353',
        overlaybackground: 'rgba(0, 0, 0, 0.5)',
        label: '#00210E',
        tagAccepted: '#BEEAF6',
        tagRejected: '#FFDAD6',
        tagPending : '#ffe58f',
        tagComplete: '#B1F1C1',
      },
      flexBasis: {
        '70p': '70%',
        '15p': '15%',
        '10p': '10%',
      },
    },
  },
  plugins: [],
};
