/* @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      // Hex values (matching the variables in globals.css) so opacity
      // modifiers such as bg-primary/20 work.
      colors: {
        primary: "#38bdf8",
        light: "#94a3b8",
      },
    },
  },
  plugins: [],
};
