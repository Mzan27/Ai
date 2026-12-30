import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        nova: {
          bg: "#080D18",
          panel: "#101827",
          line: "#243247",
          blue: "#5B8CFF",
          cyan: "#43D9D2"
        }
      },
      boxShadow: { glow: "0 0 35px rgba(91,140,255,.16)" }
    }
  },
  plugins: []
};
export default config;
