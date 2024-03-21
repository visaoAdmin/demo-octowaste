/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2E6A44',
        darkprimary: '#181D18',
        subText : '#414942',
        primaryColors : {
          100 : "#EDF2EB"
        }
      },
      flexBasis: {
        '70p': '70%',
        '15p': '15%',
        '10p': '10%'
      },
    },
  },
  plugins: [],
};
