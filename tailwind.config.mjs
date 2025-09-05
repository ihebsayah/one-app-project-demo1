/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  darkMode: "class",
  theme: {
    container: {
      screens: {
        sm: "640px",
        md: "640px",
        lg: "640px",
        xl: "640px",
        "640px": "1496px",
      },
    },
    extend: {},
  },
  plugins: [],
};
