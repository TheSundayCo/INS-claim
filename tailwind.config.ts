import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#071124",
          900: "#0B1933",
          800: "#13274D",
          700: "#1D386B",
        },
        accent: {
          400: "#FACC15",
          500: "#EAB308",
          600: "#CA8A04",
        },
      },
    },
  },
  plugins: [],
};
export default config;
