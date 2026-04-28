import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "#0B1020",
        surface: "#11182E",
        card: "#161F37",
        accent: {
          blue: "#2F7BFF",
          cyan: "#22D3EE",
          green: "#22C55E",
          purple: "#A855F7"
        }
      },
      boxShadow: {
        glass: "0 8px 30px rgba(15, 23, 42, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
