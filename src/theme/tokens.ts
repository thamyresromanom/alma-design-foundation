/**
 * ALMA — Design Tokens
 *
 * Fonte única de verdade em TypeScript. Os mesmos valores estão declarados
 * como CSS custom properties em `src/styles.css` (formato oklch).
 * Use estes tokens quando precisar dos valores em JS; na UI, prefira as
 * classes semânticas do Tailwind (bg-surface, text-muted-foreground, ...).
 */

export const colors = {
  primary: "#879BBF",
  background: "#FAF8F4",
  surface: "#F4F1EC",
  backgroundSecondary: "#EDE7DF",
  support: "#C8D4C0",
  highlight: "#D8C3A5",
  textPrimary: "#3B3B3B",
  textSecondary: "#7A746E",
  border: "#E8E3DD",
  success: "#88B48A",
  warning: "#D8B26E",
  error: "#C98E84",
} as const;

/** Escala de espaçamento derivada da base de 24px. */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  base: 24,
  xl: 32,
  "2xl": 48,
  "3xl": 64,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 28,
  full: 9999,
} as const;

export const typography = {
  fontSans: '"Inter", ui-sans-serif, system-ui, sans-serif',
  fontSerif: '"Cormorant Garamond", ui-serif, Georgia, serif',
  weight: { regular: 400, medium: 500, semibold: 600 },
} as const;

export const shadows = {
  soft: "0 1px 2px rgba(59, 59, 59, 0.04)",
  lifted: "0 6px 20px -12px rgba(59, 59, 59, 0.14)",
} as const;

export const motion = {
  duration: { fast: 150, base: 220, slow: 400 },
  easing: "cubic-bezier(0.32, 0.72, 0, 1)",
} as const;

export const tokens = { colors, spacing, radius, typography, shadows, motion } as const;
export type Tokens = typeof tokens;
