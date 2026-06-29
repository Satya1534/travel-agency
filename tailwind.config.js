/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        washi: "#FAF6F0",
        tan: "#E8E2D6",
        kraft: "#D8CBB8",
        ink: "#1C2B2D",
        akane: "#A8434B",
        "akane-dark": "#8A363D",
        moss: "#5C7C6F",
        "moss-light": "#7B9C8E",
      },
      fontFamily: {
        display: ["var(--font-shippori)", "serif"],
        body: ["var(--font-noto)", "sans-serif"],
      },
      maxWidth: {
        content: "1180px",
      },
      letterSpacing: {
        widish: "0.08em",
        wides: "0.18em",
      },
      backgroundImage: {
        "grain": "radial-gradient(circle at 1px 1px, rgba(28,43,45,0.06) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
