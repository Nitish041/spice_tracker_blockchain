/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Legacy (kept for any remaining inline Tailwind usage)
        cream: "#F8F5F2",
        warm:  "#D65A31",
        ink:   "#1E1E1E",
        verify:"#2BB673",
        // Enterprise design system
        earth: {
          50:  "#f7f3ef",
          100: "#ede4da",
          200: "#d9c8b6",
          300: "#c4a88f",
          400: "#b08a6d",
          500: "#9c6e50",
          600: "#7a5038",
          700: "#5c3825",
          800: "#3e2418",
          900: "#261610",
          950: "#160d08",
        },
        amber: {
          DEFAULT: "#c8743a",
          light:   "#e68b4a",
          dark:    "#9a5427",
          dim:     "rgba(200,116,58,0.18)",
        },
        sage: {
          DEFAULT: "#5a8c6e",
          light:   "#6fa882",
          dark:    "#3d6650",
          dim:     "rgba(90,140,110,0.18)",
        },
        surface: {
          base:     "#0d0b09",
          layer:    "#141210",
          elevated: "#1c1814",
        },
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body:    ["Inter", "system-ui", "sans-serif"],
        mono:    ["ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
        xs:    ["0.75rem",   { lineHeight: "1rem" }],
        sm:    ["0.875rem",  { lineHeight: "1.375rem" }],
        base:  ["1rem",      { lineHeight: "1.625rem" }],
        lg:    ["1.125rem",  { lineHeight: "1.75rem" }],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        premium: "0 30px 60px rgba(87,35,16,0.18)",
        sm:   "0 2px 8px rgba(0,0,0,0.28)",
        md:   "0 8px 24px rgba(0,0,0,0.36)",
        lg:   "0 20px 56px rgba(0,0,0,0.48)",
        amber:"0 12px 32px rgba(200,116,58,0.22)",
      },
      backgroundImage: {
        "amber-gradient": "linear-gradient(135deg,#e68b4a 0%,#c8743a 100%)",
        "dark-panel":
          "linear-gradient(160deg,#1e1a16 0%,#1c1814 100%)",
      },
      animation: {
        "fade-up":      "fadeUp 600ms ease forwards",
        "float-soft":   "floatSoft 4s ease-in-out infinite",
        "pulse-skeleton":"skeletonPulse 1.6s ease-in-out infinite",
        "slide-in":     "slideIn 220ms ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        floatSoft: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-8px)" },
        },
        skeletonPulse: {
          "0%, 100%": { opacity: "0.4" },
          "50%":      { opacity: "0.9" },
        },
        slideIn: {
          "0%":   { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
