/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4F5F2",
        surface: "#FFFFFF",
        ink: "#1F2B27",
        "ink-soft": "#5C6E64",
        "ink-faint": "#8B9A90",
        line: "#DFE2D8",
        tag: "#E4E6DE",
        lime: "#D6E85A",
        "lime-dim": "#EEF3C9",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["Manrope", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: 1 },
          "50%, 100%": { opacity: 0 },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};
