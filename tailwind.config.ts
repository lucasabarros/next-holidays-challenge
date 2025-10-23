import type { Config } from 'tailwindcss';

export default {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 500: "#234FFF", 600: "#1F43D6" }
      },
      borderRadius: { '2xl': '1rem' }
    }
  },
  plugins: []
} satisfies Config;
