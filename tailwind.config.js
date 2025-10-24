/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        slideFromLeft: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" },
        },
        slideFromRight: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      animation: {
        slideFromLeft: "slideFromLeft 2s ease-in-out duration-500 forwards",
        slideFromRight: "slideFromRight 2s ease-in-out duration-500 forwards",
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide')
  ],
}

