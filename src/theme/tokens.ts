/**
 * Single source of truth for brand and theme.
 * Change app name and colors here to update everywhere.
 */
export const brand = {
  brandName: 'Construction Takeoff',
  brandShortName: 'Takeoff',
} as const

export const colors = {
  primary: '#0f766e',
  primaryHover: '#0d9488',
  primaryMuted: '#ccfbf1',
  secondary: '#64748b',
  secondaryHover: '#475569',
  surface: '#ffffff',
  surfaceAlt: '#f8fafc',
  text: '#0f172a',
  textMuted: '#64748b',
  border: '#e2e8f0',
  error: '#dc2626',
  errorMuted: '#fef2f2',
  success: '#16a34a',
  successMuted: '#f0fdf4',
} as const

export const typography = {
  fontHeading: '"DM Sans", system-ui, sans-serif',
  fontBody: '"Inter", system-ui, sans-serif',
} as const

export const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  xxl: '3rem',
} as const

export const radius = {
  sm: '0.25rem',
  md: '0.5rem',
  lg: '0.75rem',
  full: '9999px',
} as const

export const tokens = {
  brand,
  colors,
  typography,
  spacing,
  radius,
} as const
