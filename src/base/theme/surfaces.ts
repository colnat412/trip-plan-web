import type { CSSObject, Theme } from '@mui/material/styles';

type SurfaceKind = 'card' | 'overlay' | 'navigation' | 'panel';

interface GlassSurfaceOptions {
  backgroundColor?: string;
  opacity?: number;
  blur?: number;
}

/** Solid content cards; light glass is reserved for navigation and overlays. */
export const glassSurface = (theme: Theme, kind: SurfaceKind = 'card', options: GlassSurfaceOptions = {}): CSSObject => {
  const palette = theme.vars?.palette ?? theme.palette;
  const floating = kind !== 'card';
  const opacity = options.opacity ?? (kind === 'card' ? 84 : kind === 'overlay' ? 86 : 76);
  const blur = options.blur ?? (floating ? 24 : 16);
  const backgroundColor = options.backgroundColor ?? palette.background.paper;
  const highlight = `color-mix(in srgb, ${palette.common.white} 20%, transparent)`;

  if (!floating) return {
    backgroundColor,
    backgroundImage: 'none',
    border: `1px solid ${palette.divider}`,
    boxShadow: 'none',
    '@media (forced-colors: active)': { borderColor: 'CanvasText' },
  };

  return {
    backgroundColor,
    backgroundImage: `linear-gradient(150deg, color-mix(in srgb, ${palette.common.white} ${floating ? 14 : 6}%, transparent), transparent 65%)`,
    border: `1px solid ${floating ? `color-mix(in srgb, ${palette.common.white} 18%, ${palette.divider})` : palette.divider}`,
    boxShadow: `inset 0 1px 0 ${highlight}, 0 ${floating ? 12 : 2}px ${floating ? 36 : 12}px color-mix(in srgb, ${palette.common.black} ${floating ? 12 : 3}%, transparent)`,
    '@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))': {
      backgroundColor: `color-mix(in srgb, ${backgroundColor} ${opacity}%, transparent)`,
      backdropFilter: `blur(${blur}px) saturate(150%)`,
      WebkitBackdropFilter: `blur(${blur}px) saturate(150%)`,
    },
    '@media (prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)': {
      backgroundColor,
      backgroundImage: 'none',
      backdropFilter: 'none',
      WebkitBackdropFilter: 'none',
      boxShadow: 'none',
      borderColor: palette.text.secondary,
    },
  };
};

/** Muted color fill and readable ink, both following the active color scheme. */
export const tonalSurface = (theme: Theme, strength = 26): CSSObject => {
  const palette = theme.vars?.palette ?? theme.palette;
  return {
    backgroundColor: `color-mix(in srgb, ${palette.primary.main} ${strength}%, ${palette.background.paper})`,
    color: `color-mix(in srgb, ${palette.primary.main} 75%, ${palette.text.primary})`,
    borderColor: `color-mix(in srgb, ${palette.primary.main} 48%, ${palette.divider})`,
  };
};

/** Blend the two brand blues into one color without diluting them with paper. */
export const brandSurface = (theme: Theme, lightShare = 28): CSSObject => {
  const palette = theme.vars?.palette ?? theme.palette;
  return {
    backgroundColor: `color-mix(in srgb, ${palette.primary.main} ${100 - lightShare}%, ${palette.primary.light})`,
    color: palette.primary.contrastText,
    borderColor: 'transparent',
  };
};

/** Shared selected treatment for navigation, choices and filters in both color schemes. */
export const selectedSurface = (theme: Theme, variant: 'tab' | 'dropdown' = 'tab'): CSSObject => {
  if (variant === 'dropdown') return dropdownSelectedSurface(theme);
  const palette = theme.vars?.palette ?? theme.palette;
  const fill = {
    backgroundColor: palette.primary.main,
    color: palette.primary.contrastText,
    borderColor: 'transparent',
  };
  return {
    ...fill,
    '--app-selected-icon-color': palette.primary.contrastText,
    backgroundImage: 'var(--app-selected-gradient)',
    boxShadow: 'none',
    '& .MuiSvgIcon-root, & .MuiListItemIcon-root': { color: 'inherit' },
    '&:hover': fill,
    '&:active': fill,
    '@media (prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)': {
      ...fill,
      backdropFilter: 'none',
      WebkitBackdropFilter: 'none',
      boxShadow: 'none',
    },
    '@media (forced-colors: active)': {
      '--app-selected-icon-color': 'HighlightText',
      backgroundColor: 'Highlight',
      backgroundImage: 'none',
      color: 'HighlightText',
      borderColor: 'Highlight',
      '&:hover, &:active': { backgroundColor: 'Highlight', color: 'HighlightText' },
    },
    '&.Mui-disabled': {
      '--app-selected-icon-color': palette.action.disabled,
      backgroundColor: palette.action.disabledBackground,
      backgroundImage: 'none',
      color: palette.action.disabled,
      borderColor: 'transparent',
    },
  };
};

/** Quiet option selection shared by Select and Autocomplete, separate from tabs. */
export const dropdownSelectedSurface = (theme: Theme): CSSObject => {
  const palette = theme.vars?.palette ?? theme.palette;
  const fill = {
    backgroundColor: `color-mix(in srgb, ${palette.primary.main} 10%, ${palette.background.paper})`,
    color: palette.text.primary,
    backgroundImage: 'none',
    boxShadow: 'none',
  };
  return {
    ...fill,
    fontWeight: 600,
    '--app-selected-icon-color': palette.primary.main,
    '& .MuiSvgIcon-root:not([data-selection-icon]), & .MuiListItemIcon-root': { color: palette.primary.main },
    '&:hover, &:active': fill,
    '@media (forced-colors: active)': {
      backgroundColor: 'Highlight', color: 'HighlightText', backgroundImage: 'none',
      '--app-selected-icon-color': 'HighlightText',
      '& .MuiSvgIcon-root:not([data-selection-icon]), & .MuiListItemIcon-root': { color: 'HighlightText' },
      '&:hover, &:active': { backgroundColor: 'Highlight', color: 'HighlightText' },
    },
    '&.Mui-disabled, &[aria-disabled="true"]': {
      color: palette.text.disabled,
      '& .MuiSvgIcon-root:not([data-selection-icon]), & .MuiListItemIcon-root': { color: palette.text.disabled },
    },
  };
};
