/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
     "./src/pages/**/*.{js,ts,jsx,tsx}",   
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}",

  ],
    theme: {
    extend: {
        container: {
           center: true,
           padding:"15px"
},
  
   colors:{
    accent:"#FF8F9C",
    blackish:"#1B1B1B",
   },
   },
    },
    plugins:[]
};