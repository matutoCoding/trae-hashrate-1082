/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        sauce: {
          50: "#FBF6EF",
          100: "#F5E9D9",
          200: "#EAD2AE",
          300: "#D4A574",
          400: "#C88B4A",
          500: "#B06A2F",
          600: "#965323",
          700: "#8B4513",
          800: "#6B3410",
          900: "#4A230B",
        },
        amberGold: {
          50: "#FDF8ED",
          100: "#FAEDD4",
          200: "#F4DAA6",
          300: "#EDC473",
          400: "#E5AC4A",
          500: "#D4A574",
          600: "#B8864A",
          700: "#966834",
          800: "#734E25",
          900: "#4A3217",
        },
        cream: {
          50: "#FFFCF7",
          100: "#FAF6F0",
          200: "#F5EEE2",
          300: "#EDE2CF",
          400: "#DFCCA8",
          500: "#C9B085",
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', "Georgia", "serif"],
        sans: ['"Noto Sans SC"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 8px rgba(139, 69, 19, 0.08)",
        "card-hover": "0 8px 24px rgba(139, 69, 19, 0.12)",
        "glow-sauce": "0 0 20px rgba(139, 69, 19, 0.3)",
      },
      backgroundImage: {
        "grain-texture":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
