/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "error-container": "#93000a",
        "outline-variant": "#3b494b",
        "on-surface": "#e3e2e7",
        "on-secondary-fixed": "#1c1b1b",
        "tertiary": "#f9f5f5",
        "surface-tint": "#00dbe9",
        "primary": "#dbfcff",
        "on-surface-variant": "#b9cacb",
        "inverse-surface": "#e3e2e7",
        "on-error": "#690005",
        "primary-fixed": "#7df4ff",
        "tertiary-fixed-dim": "#c9c6c5",
        "tertiary-fixed": "#e5e2e1",
        "surface-container-highest": "#343539",
        "inverse-primary": "#006970",
        "on-secondary-fixed-variant": "#474746",
        "surface-bright": "#38393d",
        "on-secondary-container": "#b7b5b4",
        "on-primary-container": "#006970",
        "on-tertiary-fixed": "#1c1b1b",
        "on-tertiary-fixed-variant": "#474646",
        "error": "#ffb4ab",
        "secondary-container": "#474746",
        "surface-container-high": "#292a2e",
        "secondary": "#c8c6c5",
        "background": "#121317",
        "secondary-fixed": "#e5e2e1",
        "primary-fixed-dim": "#00dbe9",
        "inverse-on-surface": "#2f3034",
        "on-tertiary": "#313030",
        "on-primary-fixed": "#002022",
        "on-error-container": "#ffdad6",
        "on-primary": "#00363a",
        "surface-container-lowest": "#0d0e12",
        "outline": "#849495",
        "surface-dim": "#121317",
        "secondary-fixed-dim": "#c8c6c5",
        "on-secondary": "#313030",
        "primary-container": "#00f0ff",
        "surface-variant": "#343539",
        "surface-container-low": "#1a1b1f",
        "on-primary-fixed-variant": "#004f54",
        "on-tertiary-container": "#605e5e",
        "on-background": "#e3e2e7",
        "tertiary-container": "#dcd9d8",
        "surface-container": "#1e1f23",
        "surface": "#121317"
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      spacing: {
        "container-max": "1280px",
        "stack-sm": "16px",
        "section-padding": "120px",
        "stack-lg": "64px",
        "unit": "8px",
        "gutter": "24px",
        "stack-md": "32px"
      },
      fontFamily: {
        "body-lg": ["Inter"],
        "body-md": ["Inter"],
        "label-caps": ["Space Grotesk"],
        "display-xl": ["Space Grotesk"],
        "headline-md": ["Space Grotesk"],
        "headline-lg": ["Space Grotesk"]
      },
      fontSize: {
        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "label-caps": ["12px", { "lineHeight": "1.0", "letterSpacing": "0.1em", "fontWeight": "700" }],
        "display-xl": ["72px", { "lineHeight": "1.1", "letterSpacing": "-0.04em", "fontWeight": "700" }],
        "headline-md": ["32px", { "lineHeight": "1.3", "fontWeight": "600" }],
        "headline-lg": ["48px", { "lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "600" }]
      }
    }
  }
}
