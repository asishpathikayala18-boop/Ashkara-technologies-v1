export const designTokens = {
  colors: {
    ink: {
      50: "#111111",
      100: "#1f1f1f",
      200: "#333333",
      300: "#525252",
      400: "#666666",
      500: "#737373",
      600: "#a3a3a3",
      700: "#d4d4d4",
      800: "#e5e5e5",
      900: "#f5f5f5",
      950: "#ffffff",
    },
    neon: {
      blue: "#e52421",
      cyan: "#f25c54",
      violet: "#b91c1c",
      purple: "#dc2626",
      mint: "#f25c54",
    },
    surface: {
      base: "#ffffff",
      raised: "#f2f2f2",
      hover: "#e5e5e5",
      line: "rgb(0 0 0 / 0.10)",
      strong: "rgb(0 0 0 / 0.18)",
    },
  },
  typography: {
    fontFamily: {
      sans: [
        "Inter",
        "ui-sans-serif",
        "system-ui",
        "-apple-system",
        "BlinkMacSystemFont",
        "Segoe UI",
        "sans-serif",
      ],
    },
    fontSize: {
      eyebrow: ["0.75rem", { lineHeight: "1rem", letterSpacing: "0" }],
      body: ["1rem", { lineHeight: "1.75rem", letterSpacing: "0" }],
      lead: ["1.125rem", { lineHeight: "2rem", letterSpacing: "0" }],
      display: ["clamp(3rem, 7vw, 6.25rem)", { lineHeight: "0.96", letterSpacing: "0" }],
    },
  },
  spacing: {
    18: "4.5rem",
    22: "5.5rem",
    30: "7.5rem",
  },
  radius: {
    xs: "0.375rem",
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
  },
  shadow: {
    glow: "0 0 36px rgb(0 163 255 / 0.32)",
    violet: "0 0 44px rgb(139 92 246 / 0.28)",
    glass: "0 24px 80px rgb(0 0 0 / 0.38)",
    button: "0 16px 36px rgb(0 163 255 / 0.22)",
  },
  animation: {
    duration: {
      fast: "160ms",
      base: "240ms",
      slow: "480ms",
    },
    easing: {
      premium: "cubic-bezier(0.22, 1, 0.36, 1)",
    },
  },
  container: {
    "site-sm": "40rem",
    site: "72rem",
    "site-lg": "88rem",
  },
  buttons: {
    height: {
      md: "2.75rem",
      lg: "3.25rem",
    },
  },
  cards: {
    border: "1px solid rgb(255 255 255 / 0.14)",
    background: "linear-gradient(135deg, rgb(255 255 255 / 0.1), rgb(255 255 255 / 0.04))",
  },
} as const;

export type DesignTokens = typeof designTokens;
