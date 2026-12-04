import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    borderRadius: {
      none: "0",
      sm: "6px",
      DEFAULT: "6px",
      md: "10px",
      lg: "16px",
      full: "9999px",
    },
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        pri: "#155E38",
        prid: "#0F4A2C",
        pril: "#E4F1E8",
        gold: "#C59B27",
        bg: "#F8FAFC",
        ink: "#14261B",
        mute: "#44574B",
        neu: "#5E6E63",
        warn: "#A8540A",
        info: "#1C5DA8",
        ok: "#1B7A43",
        bad: "#B3261E",
      },
    },
  },
} satisfies Config;
