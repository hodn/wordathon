import { createTheme } from '@mui/material/styles';

// Design tokens from the Wordathon design system (light mode).
export const tokens = {
  cyan: '#00838F',
  orange: '#FF3D00',
  primary: '#006872',
  primaryTint: '#CDF8FF',
  onPrimaryTint: '#00363C',
  secondary: '#B02700',
  secondaryTint: '#FFEDE9',
  onSecondaryTint: '#621100',
  background: '#FAFCFF',
  surface: '#FFFFFF',
  surfaceLow: '#F2F6F7',
  surfaceContainer: '#E7EFF1',
  surfaceHigh: '#DCE6E8',
  ink: '#021F29',
  inkVariant: '#3E494A',
  outline: '#6E797B',
  hairline: '#BDC9CA',
  error: '#BA1A1A',
};

export const fonts = {
  display: '"Mulish", "Instrument Sans", sans-serif',
  body: '"Instrument Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  mono: '"Spline Sans Mono", ui-monospace, Menlo, monospace',
};

export const ease = 'cubic-bezier(0.2, 0, 0, 1)';

// Shared sx fragments
export const monoNums = { fontFamily: fonts.mono, fontWeight: 700, fontVariantNumeric: 'tabular-nums' };
export const sectionCard = {
  p: 2,
  bgcolor: tokens.surface,
  border: `1px solid ${tokens.hairline}`,
  borderRadius: '18px',
  animation: `wa-enter 240ms ${ease}`,
};
export const mutedCard = { ...sectionCard, bgcolor: tokens.surfaceLow };

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: tokens.cyan, dark: tokens.primary, light: tokens.primaryTint, contrastText: '#FFFFFF' },
    secondary: { main: tokens.orange, dark: tokens.secondary, light: tokens.secondaryTint, contrastText: '#FFFFFF' },
    error: { main: tokens.error },
    background: { default: tokens.background, paper: tokens.surface },
    text: { primary: tokens.ink, secondary: tokens.inkVariant },
    divider: tokens.hairline,
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: fonts.body,
    h1: { fontFamily: fonts.display, fontWeight: 800, fontSize: 32, lineHeight: '36px', letterSpacing: '-0.5px' },
    h2: { fontFamily: fonts.display, fontWeight: 800, fontSize: 28, lineHeight: '34px', letterSpacing: '-0.35px' },
    h3: { fontFamily: fonts.display, fontWeight: 700, fontSize: 24, lineHeight: '28px', letterSpacing: '-0.2px' },
    h4: { fontFamily: fonts.display, fontWeight: 700, fontSize: 20, lineHeight: '24px', letterSpacing: '-0.1px' },
    h5: { fontFamily: fonts.display, fontWeight: 700, fontSize: 20, lineHeight: '24px', letterSpacing: '-0.1px' },
    h6: { fontFamily: fonts.body, fontWeight: 700, fontSize: 16, lineHeight: '22px' },
    subtitle1: { fontWeight: 700, fontSize: 16, lineHeight: '22px' },
    subtitle2: { fontWeight: 700, fontSize: 14, lineHeight: '18px', letterSpacing: '0.15px' },
    body1: { fontWeight: 500, fontSize: 16, lineHeight: '24px' },
    body2: { fontWeight: 500, fontSize: 14, lineHeight: '21px' },
    caption: { fontWeight: 600, fontSize: 12, lineHeight: '16px', letterSpacing: '0.2px' },
    overline: { fontWeight: 700, fontSize: 12, lineHeight: '16px', letterSpacing: '0.6px' },
    button: { fontWeight: 700, fontSize: 15, letterSpacing: '0.15px', textTransform: 'none' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: { body: { backgroundColor: tokens.background } },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: { border: `1px solid ${tokens.hairline}`, borderRadius: 18, padding: 16 },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 9999,
          minHeight: 44,
          paddingLeft: 20,
          paddingRight: 20,
          transition: `transform 90ms ${ease}, background-color 120ms ${ease}`,
          '&:active': { transform: 'scale(0.97)' },
        },
        sizeLarge: { minHeight: 48, fontSize: 16 },
        outlined: {
          borderColor: tokens.hairline,
          color: tokens.ink,
          backgroundColor: tokens.surface,
          '&:hover': { borderColor: tokens.outline, backgroundColor: tokens.surfaceLow },
        },
        containedPrimary: { '&:hover': { backgroundColor: tokens.primary } },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { transition: `transform 90ms ${ease}`, '&:active': { transform: 'scale(0.95)' } },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 9999, fontWeight: 700 },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: tokens.surfaceLow,
          '& .MuiOutlinedInput-notchedOutline': { borderColor: tokens.hairline },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: tokens.outline },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: tokens.cyan, borderWidth: 2 },
        },
        input: { padding: '14px 16px', fontWeight: 500 },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 18, border: `1px solid ${tokens.hairline}`, margin: 16, width: 'calc(100% - 32px)' },
      },
    },
    MuiBackdrop: {
      styleOverrides: { root: { backgroundColor: 'rgba(2, 31, 41, 0.5)' } },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { backgroundColor: '#19343E', fontSize: 13, fontWeight: 500, borderRadius: 8, padding: '6px 10px' },
        arrow: { color: '#19343E' },
      },
    },
    MuiAlert: {
      styleOverrides: { root: { borderRadius: 14 } },
    },
    MuiSnackbarContent: {
      styleOverrides: { root: { borderRadius: 9999, backgroundColor: '#19343E', fontWeight: 600 } },
    },
  },
});

export default theme;
