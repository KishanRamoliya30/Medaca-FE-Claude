/**
 * Centralized Design Tokens / Style Constants
 * Single source of truth for colors, typography, spacing, radius, borders, shadows, z-index, and breakpoints.
 */

export const colors = {
  primary: {
    main: '#0878f9',
    dark: '#075ec5',
    light: '#e6f2ff',
    contrastText: '#ffffff',
    badgeBg: '#eaf4ff',
    badgeBorder: '#c8e0fe',
    badgeHoverShadow: 'rgba(8, 120, 249, 0.25)',
    focusOutline: '#89bffc',
    focusShadow: 'rgba(8, 120, 249, 0.15)',
    brandShadow: 'rgba(8, 120, 249, 0.2)',
    avatarBg: '#e7f1ff',
    avatarText: '#0865cf',
    avatarBorder: '#d4e6fd',
  },
  secondary: {
    main: '#05aeb8',
    dark: '#048b9a',
    light: '#e6f7f8',
    contrastText: '#ffffff',
  },
  background: {
    default: '#f4f8fc',
    paper: '#ffffff',
    input: '#fbfdff',
    hover: '#f3f7fc',
    active: '#eaf3ff',
    workspaceOption: '#f7faff',
  },
  text: {
    primary: '#102d4e',
    body: '#152c46',
    secondary: '#60758a',
    nav: '#486078',
    darkHeader: '#18344e',
    subtle: '#7b8d9f',
    menuItem: '#274964',
    menuIcon: '#6a839b',
    menuArrow: '#a4b5c6',
    footer: '#6c7f90',
  },
  border: {
    default: '#d9e4ee',
    light: '#eef2f7',
  },
  status: {
    success: {
      main: '#10b981',
      dark: '#059669',
      bg: '#e9f7ef',
      text: '#20774c',
    },
    danger: {
      main: '#c7333d',
      bg: '#fff1f2',
    },
    warning: {
      bg: '#fff3e8',
      text: '#b94f0b',
    },
    purple: {
      bg: '#f3ecff',
      text: '#7640b9',
    },
  },
} as const;

export const fontFamilies = {
  main: 'Inter, "Noto Sans JP", system-ui, sans-serif',
  monospace: 'monospace',
} as const;

export const fontSizes = {
  eyebrow: '0.65rem',
  xs: '0.7rem',
  sm: '0.75rem',
  navSm: '0.78rem',
  bodySm: '0.8rem',
  navMd: '0.83rem',
  body: '0.85rem',
  subhead: '0.95rem',
  base: '1rem',
  titleSm: '1.15rem',
  titleMd: '1.35rem',
} as const;

export const fontWeights = {
  regular: 400,
  medium: 500,
  semiBold: 600,
  bold: 700,
  extraBold: 750,
  black: 800,
} as const;

export const spacing = {
  xxs: '0.25rem', // 4px
  xs: '0.3rem', // 5px / 4.8px
  sm: '0.5rem', // 8px
  md: '0.75rem', // 12px
  base: '1rem', // 16px
  lg: '1.25rem', // 20px
  xl: '1.5rem', // 24px
  xxl: '2rem', // 32px
  xxxl: '3rem', // 48px
} as const;

export const borderRadius = {
  xs: '6px',
  sm: '8px',
  md: '10px',
  lg: '12px',
  brand: '13px',
  xl: '14px',
  modal: '16px',
  card: '1.1rem',
  rem: '1rem',
  full: '50%',
} as const;

export const borderColors = {
  default: '#d9e4ee',
  light: '#eef2f7',
  focus: '#0878f9',
  focusRing: '#89bffc',
  badge: '#c8e0fe',
  avatar: '#d4e6fd',
} as const;

export const shadows = {
  none: 'none',
  xs: '0 2px 6px rgba(22, 67, 111, 0.04)',
  sm: '0 3px 18px rgba(22, 67, 111, 0.04)',
  md: '0 4px 12px rgba(22, 67, 111, 0.04)',
  lg: '0 8px 24px rgba(22, 67, 111, 0.04)',
  xl: '0 18px 50px rgba(22, 67, 111, 0.12)',
  brand: '0 5px 12px rgba(8, 120, 249, 0.2)',
  badgeHover: '0 4px 10px rgba(8, 120, 249, 0.25)',
  menu: '0 16px 48px rgba(22, 49, 78, 0.15)',
  focus: '0 0 0 3px rgba(8, 120, 249, 0.15)',
  muiPrimaryElevated: '0 6px 14px rgba(8, 120, 249, 0.12)',
  muiPrimaryHeavy: '0 10px 24px rgba(8, 120, 249, 0.22)',
  muiPrimaryStrong: '0 14px 28px rgba(8, 120, 249, 0.28)',
  muiDarkElevated: '0 10px 28px rgba(16, 42, 67, 0.15)',
} as const;

export const zIndex = {
  header: 1100,
  modal: 1300,
  skipLink: 1400,
  popover: 1500,
} as const;

export const breakpoints = {
  xs: 0,
  sm: 600,
  md: 900,
  lg: 1200,
  xl: 1600,
} as const;

/**
 * HomeCare landing page tokens (Figma "Project Home Services").
 * Scoped to the public /home-services page; mirrored as --hc-* in global.css.
 * Do not use these in Medaca portal screens.
 */
export const homeCare = {
  colors: {
    primary: '#4540e1',
    primaryDark: '#3632af',
    primaryTint: '#ececfc',
    accent: '#ffb752',
    text: '#333333',
    textLight: '#666666',
    border: '#dde4ee',
    surface: '#ffffff',
    tile: '#f4f4f7',
    footer: '#f5f5f5',
    imageOverlay: 'rgba(0, 0, 0, 0.12)',
  },
  fontFamilies: {
    main: '"Alexandria", "Noto Sans JP", system-ui, sans-serif',
    price: '"Figtree", "Alexandria", system-ui, sans-serif',
  },
  radius: {
    card: '16px',
    panel: '24px',
    pill: '40px',
    search: '60px',
    round: '100px',
  },
  shadows: {
    floating: '0 2px 4px -1px #0000000f, 0 4px 6px -1px #0000001a',
  },
  layout: {
    containerWidth: '1200px',
    headerHeight: '79px',
  },
} as const;

export const designTokens = {
  colors,
  fontFamilies,
  fontSizes,
  fontWeights,
  spacing,
  borderRadius,
  borderColors,
  shadows,
  zIndex,
  breakpoints,
  homeCare,
} as const;

export default designTokens;
