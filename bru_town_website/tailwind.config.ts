import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "cafe-ink": "#1f1711",
        "cafe-olive": "#535c47",
        "cafe-olive-dark": "#2f3528",
        "cafe-coral": "#f06b55",
        "cafe-teal": "#1b9b9f",
        "cafe-gold": "#f7a51e",
        "cafe-cream": "#fff7d6",
        "cafe-paper": "#fff2df",
        "on-background": "#1d1d03",
        tertiary: "#25686a",
        "on-primary-fixed": "#2f1500",
        "on-tertiary-fixed": "#002021",
        "inverse-on-surface": "#f5f3c7",
        "surface-variant": "#e6e5b9",
        "secondary-fixed": "#fedcbe",
        "inverse-primary": "#ffb77d",
        "surface-container-lowest": "#fff2df",
        "tertiary-fixed-dim": "#92d2d3",
        secondary: "#725a42",
        "secondary-fixed-dim": "#e1c1a4",
        "on-error": "#ffffff",
        "on-surface-variant": "#554336",
        "primary-container": "#f28c28",
        "surface-bright": "#fefccf",
        "surface-container-highest": "#e6e5b9",
        "outline-variant": "#dbc2b0",
        "on-error-container": "#93000a",
        surface: "#fefccf",
        "primary-fixed-dim": "#ffb77d",
        "on-primary": "#ffffff",
        "tertiary-container": "#71b0b2",
        "on-secondary": "#ffffff",
        "on-tertiary-container": "#004244",
        "primary-fixed": "#ffdcc3",
        "on-secondary-fixed": "#291806",
        "on-surface": "#1d1d03",
        "inverse-surface": "#323214",
        "surface-container-high": "#eceabe",
        background: "#fefccf",
        "tertiary-fixed": "#aeeef0",
        "error-container": "#ffdad6",
        "on-secondary-container": "#796048",
        "on-primary-container": "#5d2f00",
        "surface-tint": "#914d00",
        outline: "#887364",
        "on-tertiary": "#ffffff",
        error: "#ba1a1a",
        "on-primary-fixed-variant": "#6e3900",
        "surface-container": "#f2f0c4",
        "secondary-container": "#fedcbe",
        primary: "#914d00",
        "surface-container-low": "#f8f6c9",
        "surface-dim": "#dedcb1",
        "on-tertiary-fixed-variant": "#004f51",
        "on-secondary-fixed-variant": "#59422c"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.5rem",
        full: "9999px"
      },
      spacing: {
        base: "8px",
        xs: "4px",
        sm: "12px",
        md: "24px",
        "container-max": "1200px",
        lg: "48px",
        xl: "64px",
        gutter: "24px"
      },
      fontFamily: {
        "display-lg": ["var(--font-bricolage)", "Bricolage Grotesque", "sans-serif"],
        "headline-lg-mobile": ["var(--font-bricolage)", "Bricolage Grotesque", "sans-serif"],
        "price-tag": ["var(--font-bricolage)", "Bricolage Grotesque", "sans-serif"],
        "headline-lg": ["var(--font-bricolage)", "Bricolage Grotesque", "sans-serif"],
        "label-caps": ["var(--font-jakarta)", "Plus Jakarta Sans", "sans-serif"],
        "menu-item-title": ["var(--font-literata)", "Literata", "serif"],
        "headline-md": ["var(--font-bricolage)", "Bricolage Grotesque", "sans-serif"],
        "menu-item-description": ["var(--font-jakarta)", "Plus Jakarta Sans", "sans-serif"]
      },
      fontSize: {
        "display-lg": ["48px", { lineHeight: "56px", letterSpacing: "0em", fontWeight: "800" }],
        "headline-lg-mobile": ["28px", { lineHeight: "36px", fontWeight: "700" }],
        "price-tag": ["16px", { lineHeight: "20px", fontWeight: "600" }],
        "headline-lg": ["32px", { lineHeight: "40px", fontWeight: "700" }],
        "label-caps": ["12px", { lineHeight: "16px", letterSpacing: "0em", fontWeight: "700" }],
        "menu-item-title": ["18px", { lineHeight: "24px", fontWeight: "700" }],
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "menu-item-description": ["14px", { lineHeight: "20px", fontWeight: "400" }]
      }
    }
  },
  plugins: []
};

export default config;
