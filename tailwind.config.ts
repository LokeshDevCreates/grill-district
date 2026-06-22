import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#0B0B0B",
          orange: "#FF6B00",
          red: "#FF3D3D",
          white: "#F5F5F5",
          gray: "#1A1A1A",
          "gray-light": "#2A2A2A",
        },
      },
      fontFamily: {
        heading: ["var(--font-bebas)", "sans-serif"],
        oswald: ["var(--font-oswald)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #FF6B00, #FF3D3D)",
        "dark-gradient": "linear-gradient(135deg, #0B0B0B, #1A1A1A)",
        "glow-gradient": "radial-gradient(ellipse at center, rgba(255,107,0,0.15) 0%, transparent 70%)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulse_glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255,107,0,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(255,107,0,0.7)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        float: "float 6s ease-in-out infinite",
        pulse_glow: "pulse_glow 2s ease-in-out infinite",
        "spin-slow": "spin-slow 20s linear infinite",
      },
      boxShadow: {
        neon: "0 0 20px rgba(255,107,0,0.5), 0 0 40px rgba(255,107,0,0.2)",
        "neon-red": "0 0 20px rgba(255,61,61,0.5), 0 0 40px rgba(255,61,61,0.2)",
        "neon-sm": "0 0 10px rgba(255,107,0,0.4)",
        glass: "0 8px 32px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};
export default config;
