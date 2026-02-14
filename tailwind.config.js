/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors:{
        primary:"#030014",
        secondary:"#151312",
        light:{
          100:"#D6C6FF",
          200:"#AB8BFF",
          300:"#7F50FF",
        },
        dark:{
          100:"#1B1B1B",
          200:"#0D0D0D",
          300:"#050505",
        },
        accent:"#AB8BFF",
      },
    },
  },
  plugins: [],
};
