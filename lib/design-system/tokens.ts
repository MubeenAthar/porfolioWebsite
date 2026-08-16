/**
 * Design system tokens — programmatic access to CSS custom properties
 */

export const colors = {
  blue: {
    50: "var(--blue-50)",
    100: "var(--blue-100)",
    200: "var(--blue-200)",
    300: "var(--blue-300)",
    400: "var(--blue-400)",
    500: "var(--blue-500)",
    600: "var(--blue-600)",
    700: "var(--blue-700)",
    800: "var(--blue-800)",
    900: "var(--blue-900)",
    950: "var(--blue-950)",
  },
  semantic: {
    background: "var(--background)",
    foreground: "var(--foreground)",
    primary: "var(--primary)",
    secondary: "var(--secondary)",
    muted: "var(--muted)",
    accent: "var(--accent)",
    border: "var(--border)",
    ring: "var(--ring)",
  },
  gradient: {
    accent: "var(--gradient-accent)",
    accentSubtle: "var(--gradient-accent-subtle)",
    surface: "var(--gradient-surface)",
  },
} as const;

export const spacing = {
  0: "var(--space-0)",
  0.5: "var(--space-0-5)",
  1: "var(--space-1)",
  2: "var(--space-2)",
  3: "var(--space-3)",
  4: "var(--space-4)",
  5: "var(--space-5)",
  6: "var(--space-6)",
  8: "var(--space-8)",
  10: "var(--space-10)",
  12: "var(--space-12)",
  16: "var(--space-16)",
  20: "var(--space-20)",
  24: "var(--space-24)",
} as const;

export const typography = {
  display: "var(--text-display)",
  h1: "var(--text-h1)",
  h2: "var(--text-h2)",
  h3: "var(--text-h3)",
  h4: "var(--text-h4)",
  bodyLg: "var(--text-body-lg)",
  body: "var(--text-body)",
  bodySm: "var(--text-body-sm)",
  caption: "var(--text-caption)",
  overline: "var(--text-overline)",
} as const;

export const radius = {
  none: "var(--radius-none)",
  xs: "var(--radius-xs)",
  sm: "var(--radius-sm)",
  md: "var(--radius-md)",
  lg: "var(--radius-lg)",
  xl: "var(--radius-xl)",
  "2xl": "var(--radius-2xl)",
  "3xl": "var(--radius-3xl)",
  full: "var(--radius-full)",
} as const;

export const shadows = {
  xs: "var(--shadow-xs)",
  sm: "var(--shadow-sm)",
  md: "var(--shadow-md)",
  lg: "var(--shadow-lg)",
  xl: "var(--shadow-xl)",
  "2xl": "var(--shadow-2xl)",
  inner: "var(--shadow-inner)",
  glow: "var(--shadow-glow)",
  glowLg: "var(--shadow-glow-lg)",
} as const;

export const motion = {
  duration: {
    instant: "var(--duration-instant)",
    fast: "var(--duration-fast)",
    normal: "var(--duration-normal)",
    slow: "var(--duration-slow)",
    slower: "var(--duration-slower)",
    slowest: "var(--duration-slowest)",
  },
  ease: {
    default: "var(--ease-default)",
    in: "var(--ease-in)",
    out: "var(--ease-out)",
    inOut: "var(--ease-in-out)",
    spring: "var(--ease-spring)",
    smooth: "var(--ease-smooth)",
  },
} as const;

export const containers = {
  xs: "var(--container-xs)",
  sm: "var(--container-sm)",
  md: "var(--container-md)",
  lg: "var(--container-lg)",
  xl: "var(--container-xl)",
  "2xl": "var(--container-2xl)",
  narrow: "var(--container-narrow)",
  default: "var(--container-default)",
  wide: "var(--container-wide)",
  full: "var(--container-full)",
} as const;

export const sectionSpacing = {
  sm: "section-spacing-sm",
  md: "section-spacing-md",
  lg: "section-spacing-lg",
  xl: "section-spacing-xl",
} as const;
