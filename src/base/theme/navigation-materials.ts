import type { CSSObject, Theme } from '@mui/material/styles';
import { glassSurface } from './surfaces';

/** Shared header/dock material, independent of the trip workspace's liquid scope. */
export const navigationGlassSurface = (theme: Theme): CSSObject => {
  const palette = theme.vars?.palette ?? theme.palette;
  return {
    ...glassSurface(theme, 'navigation', { opacity: 64, blur: 24 }),
    borderRadius: 'var(--app-radius-pill)',
    cornerShape: 'round',
    borderColor: `color-mix(in srgb, ${palette.common.white} 65%, ${palette.divider})`,
    backgroundImage: `linear-gradient(180deg, color-mix(in srgb, ${palette.common.white} 34%, transparent), transparent 65%)`,
    boxShadow: `inset 0 1px 2px color-mix(in srgb, ${palette.common.white} 80%, transparent), inset 0 -1px 2px color-mix(in srgb, ${palette.common.white} 32%, transparent), 0 6px 18px color-mix(in srgb, ${palette.common.black} 12%, transparent)`,
    ...theme.applyStyles('dark', {
      borderColor: 'rgb(185 209 245 / .397)',
      backgroundImage: 'linear-gradient(175deg, rgb(175 205 255 / .122), transparent 75%)',
      boxShadow: 'inset 0 1px 0 rgb(255 255 255 / .107), 0 6px 18px rgb(0 0 0 / .24)',
      '@media (prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)': {
        borderColor: palette.text.secondary, backgroundImage: 'none', boxShadow: 'none',
      },
    }),
  };
};

export const bottomNavigationGlass = (theme: Theme): CSSObject => ({
  ...navigationGlassSurface(theme),
  ...theme.applyStyles('light', {
    '@media (prefers-contrast: no-preference) and (forced-colors: none)': {
      '@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))': {
        backgroundColor: 'rgb(255 255 255 / .48)',
        backgroundImage: 'linear-gradient(165deg, rgb(255 255 255 / .42), rgb(145 190 250 / .16) 62%, rgb(207 230 255 / .24))',
        borderColor: 'rgb(255 255 255 / .88)',
        boxShadow: 'inset 0 1px 2px #fff, inset 0 -1px 2px rgb(79 130 202 / .16), 0 6px 18px rgb(29 67 121 / .17), 0 1px 4px rgb(29 67 121 / .08)',
        '@media (prefers-reduced-transparency: reduce)': {
          backgroundColor: (theme.vars?.palette ?? theme.palette).background.paper,
          backgroundImage: 'none', boxShadow: 'none', borderColor: (theme.vars?.palette ?? theme.palette).text.secondary,
        },
      },
    },
  }),
});

export const bottomNavigationAction = (theme: Theme): CSSObject => {
  const palette = theme.vars?.palette ?? theme.palette;
  return {
    // Also styles actions portalled by the current page into the dock.
    '&& .MuiButtonBase-root': {
      width: 56, height: 56, minWidth: 56, minHeight: 56, padding: 0,
      borderRadius: '50%', cornerShape: 'round',
      color: palette.primary.contrastText,
      border: `1px solid color-mix(in srgb, ${palette.common.white} 72%, ${palette.primary.light})`,
      backgroundColor: palette.primary.main,
      backgroundImage: `linear-gradient(180deg, color-mix(in srgb, ${palette.common.white} 36%, transparent), transparent 52%), linear-gradient(135deg, ${palette.primary.light}, ${palette.primary.main})`,
      boxShadow: `inset 0 1px 3px color-mix(in srgb, ${palette.common.white} 85%, transparent), inset 0 -2px 4px color-mix(in srgb, ${palette.primary.dark} 60%, transparent), 0 4px 12px color-mix(in srgb, ${palette.primary.main} 30%, transparent)`,
      ...theme.applyStyles('dark', {
        backgroundColor: palette.background.paper,
        backgroundImage: `linear-gradient(150deg, color-mix(in srgb, ${palette.primary.main} 27.4%, transparent), transparent)`,
        borderColor: `color-mix(in srgb, ${palette.primary.main} 63.8%, transparent)`,
        color: palette.primary.main,
        boxShadow: 'inset 0 1px 0 rgb(255 255 255 / .122), 0 4px 12px rgb(0 0 0 / .24)',
      }),
      WebkitTapHighlightColor: 'transparent',
      '&.Mui-disabled, &[aria-disabled="true"]': { opacity: 0.5, boxShadow: 'none' },
      '&.Mui-focusVisible': { outline: '2px solid', outlineColor: palette.primary.main, outlineOffset: 3 },
      '@media (prefers-reduced-transparency: reduce), (prefers-contrast: more)': {
        backgroundImage: 'none', boxShadow: 'none',
      },
      '@media (forced-colors: active)': {
        backgroundColor: 'ButtonFace', color: 'ButtonText', borderColor: 'ButtonText',
        backgroundImage: 'none', boxShadow: 'none',
      },
    },
  };
};
