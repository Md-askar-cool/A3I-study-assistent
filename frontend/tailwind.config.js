/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FBF8F2",
        ink: "#1F2430",
        indigo: {
          50: "#EEF0FC",
          100: "#DBDFF8",
          400: "#5B5FE3",
          600: "#3A3DBE",
          700: "#2E2F97"
        },
        marigold: {
          50: "#FEF6E7",
          100: "#FCE9C2",
          400: "#F0A93B",
          500: "#E0951F",
          600: "#B87415"
        },
        teal: {
          50: "#E9F6F3",
          400: "#2C9C87",
          600: "#1D7A69"
        },
        line: "#E7E1D4"
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"]
      },
      boxShadow: {
        card: "0 1px 2px rgba(31,36,48,0.04), 0 4px 16px rgba(31,36,48,0.06)"
      }
    }
  },
  plugins: []
};
