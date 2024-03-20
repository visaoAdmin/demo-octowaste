/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors :{
        primary : "#0C4D2A",
        darkprimary : "#181D18",
      },
      flexBasis: {
        '70p' : "70%",
        '15p' : "15%",
      }
    },
  },
  plugins: [],
}

