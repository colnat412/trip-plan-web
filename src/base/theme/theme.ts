'use client';

import { createTheme } from '@mui/material/styles';
import { pageBackground } from './page-background';
import { dialogPaperLayout } from './dialog-layout';
import { dropdownSelectedSurface, glassSurface, selectedSurface } from './surfaces';
import { interactionTransition } from './interactions';
import { APP_PRIMARY_COLORS, APP_THEME_COLORS } from '@/base/constants/brand';

const brandPalette = {
  primary: APP_PRIMARY_COLORS,
  secondary: {
    main: '#F59E0B',
    light: '#FCD34D',
    dark: '#F97316',
    contrastText: '#1F2937',
  },
  success: {
    main: '#16A34A',
    light: '#DCFCE7',
    dark: '#166534',
    contrastText: '#FFFFFF',
  },
  error: {
    main: '#DC2626',
    light: '#FEE2E2',
    dark: '#991B1B',
    contrastText: '#FFFFFF',
  },
  warning: {
    main: '#F59E0B',
    light: '#FEF3C7',
    dark: '#D97706',
    contrastText: '#1F2937',
  },
  info: {
    main: '#0284C7',
    light: '#E0F2FE',
    dark: '#0369A1',
    contrastText: '#FFFFFF',
  },
} as const;

const appTheme = createTheme({
  cssVariables: { colorSchemeSelector: 'data' },
  colorSchemes: {
    light: {
      palette: {
        ...brandPalette,
        mode: 'light',
        background: { default: '#EFF6FF', paper: APP_THEME_COLORS.light },
        text: { primary: '#0F172A', secondary: '#475569' },
        divider: 'rgba(16, 71, 185, 0.12)',
      },
    },
    dark: {
      palette: {
        ...brandPalette,
        mode: 'dark',
        primary: {
          ...brandPalette.primary,
          main: '#80B4FF',
          light: '#B2D2FF',
          dark: APP_PRIMARY_COLORS.main,
          contrastText: '#0F172A',
        },
        info: {
          main: '#38BDF8',
          light: '#7DD3FC',
          dark: '#0284C7',
          contrastText: '#0F172A',
        },
        warning: {
          main: '#FBBF24',
          light: '#FDE68A',
          dark: '#D97706',
          contrastText: '#1F2937',
        },
        background: { default: '#071225', paper: APP_THEME_COLORS.dark },
        text: { primary: '#F8FAFC', secondary: '#B6C2D2' },
        divider: 'rgba(148, 163, 184, 0.22)',
      },
    },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: 'var(--font-body)',
    h1: {
      fontSize: '24px',
      lineHeight: 1.4,
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      letterSpacing: '-0.5px',
    },
    h2: {
      fontSize: '20px',
      lineHeight: 1.4,
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      letterSpacing: '-0.5px',
    },
    h3: {
      fontSize: '18px',
      lineHeight: 1.4,
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      letterSpacing: '-0.25px',
    },
    h4: {
      fontSize: '17px',
      lineHeight: 1.4,
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      letterSpacing: '0px',
    },
    h5: { fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 600, lineHeight: 1.5 },
    h6: { fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 600, lineHeight: 1.5 },
    body1: { fontSize: '15px', lineHeight: 1.6 },
    body2: { fontSize: '14px', lineHeight: 1.6 },
    subtitle1: { fontSize: '16px', fontWeight: 600, lineHeight: 1.5 },
    subtitle2: { fontSize: '15px', fontWeight: 600, lineHeight: 1.5 },
    caption: { fontSize: '12px', lineHeight: 1.5 },
    button: { fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        html: { minHeight: '100%' },
        body: { minHeight: '100%', margin: 0, fontFamily: 'var(--font-body)',
          '&': pageBackground(theme),
          '--app-selected-fill': (theme.vars?.palette ?? theme.palette).primary.main,
          '--app-selected-gradient': `linear-gradient(180deg, ${(theme.vars?.palette ?? theme.palette).primary.light}, ${(theme.vars?.palette ?? theme.palette).primary.dark})`,
          ...theme.applyStyles('dark', {
            '--app-selected-gradient': `linear-gradient(180deg, ${(theme.vars?.palette ?? theme.palette).primary.light}, ${(theme.vars?.palette ?? theme.palette).primary.main})`,
          }),
        },
        '*': { boxSizing: 'border-box' },
        a: { color: 'inherit', textDecoration: 'none' },
      }),
    },
    MuiMenuItem: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 'var(--app-radius-small)',
          '&.Mui-selected, &.Mui-selected.Mui-focusVisible': dropdownSelectedSurface(theme),
        }),
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: ({ theme }) => ({ '&.Mui-selected': selectedSurface(theme) }),
      },
    },
    MuiTab: {
      styleOverrides: {
        root: ({ theme }) => ({ '&.Mui-selected': selectedSurface(theme) }),
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: { fontFamily: 'var(--font-body)' },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          minHeight: 44,
          paddingInline: 16,
          borderRadius: 'var(--app-radius-control)',
          textTransform: 'none',
          fontWeight: 600,
        },
        sizeLarge: { minHeight: 46, fontSize: '15px' },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => {
          const palette = theme.vars?.palette ?? theme.palette;

          return {
            minHeight: 44,
            // Khuyết viền theo label vẫn cập nhật ngay, không animate kích thước.
            '& .MuiOutlinedInput-notchedOutline legend': { transition: 'none' },
            borderRadius: 'var(--app-radius-control)',
            backgroundColor: palette.background.paper,
            '& .MuiOutlinedInput-notchedOutline': {
              ...interactionTransition(theme, ['border-color']),
            },
            ...interactionTransition(theme, ['box-shadow', 'background-color']),
            '&.MuiInputBase-root.Mui-disabled': {
              ...glassSurface(theme, 'navigation', {
                opacity: 86, blur: 10,
                backgroundColor: `color-mix(in srgb, ${palette.text.primary} 5%, ${palette.background.paper})`,
              }),
              border: 0,
              borderColor: palette.divider,
              boxShadow: 'none',
              color: palette.text.disabled,
              '& .MuiOutlinedInput-notchedOutline': { borderColor: palette.divider },
              '& .MuiInputBase-input': {
                color: 'inherit',
                WebkitTextFillColor: 'currentColor',
                opacity: 1,
              },
              '& .MuiSelect-select > span, & .MuiInputAdornment-root, & .MuiSvgIcon-root': {
                color: palette.text.disabled,
              },
            },
            '&.Mui-focused:not(.Mui-error):not(.Mui-disabled)': {
              boxShadow: `0 0 0 3px color-mix(in srgb, ${palette.primary.main} 12%, transparent)`,
            },
            '&.Mui-error.Mui-focused:not(.Mui-disabled)': {
              boxShadow: `0 0 0 3px color-mix(in srgb, ${palette.error.main} 12%, transparent)`,
            },
            '&:not(.Mui-error):not(.Mui-disabled):hover .MuiOutlinedInput-notchedOutline': {
              borderColor: palette.primary.main,
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderWidth: 2,
            },
            '&.Mui-error .MuiOutlinedInput-notchedOutline': {
              borderWidth: 1.5,
            },
          };
        },
        input: { padding: '11px 14px' },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: ({ theme }) => ({
          fontSize: '15px',
          [theme.breakpoints.down('sm')]: { fontSize: '16px' },
        }),
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: ({ theme }) => {
          const palette = theme.vars?.palette ?? theme.palette;

          return {
            color: palette.text.secondary,
            fontWeight: 500,
            '&.Mui-focused': { color: palette.primary.main },
            '&.Mui-error': { color: palette.error.main },
            '&.Mui-disabled': { color: palette.text.disabled },
          };
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          marginLeft: 4,
          marginTop: 6,
          fontSize: '12px',
          lineHeight: 1.5,
          overflowWrap: 'anywhere',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => {
          return {
            borderRadius: 'var(--app-radius-card)',
            border: `1px solid ${(theme.vars?.palette ?? theme.palette).divider}`,
            boxShadow: 'none',
          };
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: { borderRadius: 'var(--app-radius-card)' },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: ({ theme, ownerState }) => ({
          ...glassSurface(theme, 'overlay'),
          ...dialogPaperLayout(ownerState),
          borderRadius: 'var(--app-radius-dialog)',
        }),
        paperFullScreen: ({ theme }) => ({
          borderRadius: 0,
          border: 0,
          '@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))': {
            backgroundColor: (theme.vars?.palette ?? theme.palette).background.paper,
            backdropFilter: 'none',
            WebkitBackdropFilter: 'none',
          },
        }),
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          minHeight: 'var(--app-dialog-header-height)',
          padding: '12px 16px',
          overflowWrap: 'anywhere',
        },
      },
    },
    MuiDialogContent: {
      styleOverrides: {
        root: { padding: 16, minHeight: 0, overflowWrap: 'anywhere' },
      },
    },
    MuiDialogActions: {
      styleOverrides: {
        root: { padding: 16, gap: 8, flexShrink: 0 },
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: ({ theme }) => ({
          ...glassSurface(theme, 'overlay'),
          borderRadius: 'var(--app-radius-card)',
        }),
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { borderRadius: 'var(--app-radius-small)' },
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        root: ({ ownerState }) => ownerState.multiple || ownerState.size === 'small' ? {} : {
          // Single-value form fields share the outlined text input's vertical padding.
          '& .MuiOutlinedInput-root.MuiAutocomplete-inputRoot': {
            paddingTop: 0,
            paddingBottom: 0,
            '& .MuiAutocomplete-input': {
              paddingTop: '11px',
              paddingBottom: '11px',
            },
          },
        },
        listbox: ({ theme }) => ({
          '& .MuiAutocomplete-option[aria-selected="true"], & .MuiAutocomplete-option[aria-selected="true"].Mui-focused, & .MuiAutocomplete-option[aria-selected="true"].Mui-focusVisible': dropdownSelectedSurface(theme),
        }),
        paper: ({ theme }) => ({
          ...glassSurface(theme, 'overlay'),
          borderRadius: 'var(--app-radius-card)',
        }),
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontSize: '12px',
          fontWeight: 700,
          textTransform: 'none',
          letterSpacing: 0,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 'var(--app-radius-badge)', fontWeight: 600 },
      },
    },
  },
});

export default appTheme;
