import { createTheme } from '@mui/material/styles';
import {
  colors,
  fontFamilies,
  fontSizes,
  fontWeights,
  borderRadius,
  borderColors,
  shadows,
  breakpoints,
} from './tokens';

export const theme = createTheme({
  breakpoints: {
    values: breakpoints,
  },
  palette: {
    primary: {
      main: colors.primary.main,
      dark: colors.primary.dark,
      light: colors.primary.light,
      contrastText: colors.primary.contrastText,
    },
    secondary: {
      main: colors.secondary.main,
      dark: colors.secondary.dark,
      light: colors.secondary.light,
      contrastText: colors.secondary.contrastText,
    },
    background: {
      default: colors.background.default,
      paper: colors.background.paper,
    },
    text: {
      primary: colors.text.primary,
      secondary: colors.text.secondary,
    },
    divider: colors.border.default,
    success: {
      main: colors.status.success.main,
      dark: colors.status.success.dark,
    },
  },
  typography: {
    fontFamily: fontFamilies.main,
    h1: {
      fontWeight: fontWeights.black,
      letterSpacing: '-0.04em',
    },
    h2: {
      fontWeight: fontWeights.black,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontWeight: fontWeights.extraBold,
    },
    subtitle1: {
      color: colors.text.secondary,
    },
    body1: {
      color: colors.text.primary,
    },
    button: {
      textTransform: 'none',
      fontWeight: fontWeights.bold,
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    shadows.none,
    shadows.xs,
    shadows.md,
    shadows.muiPrimaryElevated,
    shadows.lg,
    shadows.muiPrimaryHeavy,
    shadows.muiDarkElevated,
    shadows.muiPrimaryStrong,
    shadows.xl,
    shadows.xl,
    shadows.xl,
    shadows.xl,
    shadows.xl,
    shadows.xl,
    shadows.xl,
    shadows.xl,
    shadows.xl,
    shadows.xl,
    shadows.xl,
    shadows.xl,
    shadows.xl,
    shadows.xl,
    shadows.xl,
    shadows.xl,
    shadows.xl,
  ],
  components: {
    MuiModal: {
      defaultProps: {
        disableScrollLock: true,
      },
    },
    MuiPopover: {
      defaultProps: {
        disableScrollLock: true,
      },
    },
    MuiMenu: {
      defaultProps: {
        disableScrollLock: true,
      },
    },
    MuiSelect: {
      defaultProps: {
        MenuProps: {
          disableScrollLock: true,
        },
      },
    },
    MuiDialog: {
      defaultProps: {
        disableScrollLock: true,
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: borderRadius.md,
          fontWeight: fontWeights.bold,
          boxShadow: shadows.none,
          '&:hover': {
            boxShadow: shadows.none,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: borderRadius.card,
          borderColor: borderColors.default,
          boxShadow: shadows.lg,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: borderColors.default,
          padding: '0.65rem 0.85rem',
        },
        head: {
          backgroundColor: colors.background.default,
          color: colors.text.primary,
          fontWeight: fontWeights.extraBold,
          fontSize: fontSizes.bodySm,
          letterSpacing: '0.02em',
          textTransform: 'uppercase',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: borderRadius.xs,
          backgroundColor: colors.background.input,
          '& fieldset': {
            borderColor: borderColors.default,
          },
          '&:hover fieldset': {
            borderColor: colors.primary.main,
          },
          '&.Mui-focused fieldset': {
            borderColor: colors.primary.main,
            borderWidth: 1,
            boxShadow: shadows.focus,
          },
        },
        input: {
          padding: '0.4rem 0.75rem',
          fontSize: fontSizes.body,
          color: colors.text.primary,
        },
      },
    },
  },
});
