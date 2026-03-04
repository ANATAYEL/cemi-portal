import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        cemiBlue: "#1C79B5",
        cemiGold: "#D4AF37"
      }
    },
  },
  plugins: [],
} satisfies Config;
