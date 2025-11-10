// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }



/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", // Scan all React files
  ],
theme: {
  extend: {
    fontFamily: {
      lato: ['Lato', 'sans-serif'],
    },
    colors: {
       accent: "#f97316", // orange, pick your brand color
    },
  },
},

}
