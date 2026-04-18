/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue:    "#2563EB",
          sky:     "#C1E8FF",
          night:   "#021024",
          glass:   "rgba(255,255,255,0.72)",
          surface: "#F8FAFC",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "Inter", "sans-serif"],
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(37,99,235,0.10)",
        card:  "0 4px 24px rgba(2,16,36,0.08)",
        glow:  "0 0 40px rgba(37,99,235,0.18)",
      },
      animation: {
        "fade-up":    "fadeUp 0.6s ease forwards",
        "pulse-slow": "pulse 3s infinite",
        "float":      "float 4s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%":     { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};
