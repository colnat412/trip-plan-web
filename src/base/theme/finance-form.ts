import type { SxProps, Theme } from '@mui/material/styles';

/** Shared compact finance forms; labels keep their native input associations. */
export const financeFormSx: SxProps<Theme> = (theme) => {
  const palette = theme.vars?.palette ?? theme.palette;
  return {
    display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0,
    '--app-radius-segmented': 'var(--app-radius-control)',
    '& .MuiFormControl-root': { minWidth: 0, gap: 0.5 },
    '& .MuiInputLabel-root': {
      position: 'static', transform: 'none', maxWidth: '100%',
      fontSize: '13px', fontWeight: 500, lineHeight: 1.5,
      color: palette.text.primary, pointerEvents: 'auto',
    },
    '& .MuiInputLabel-root.Mui-disabled': { color: palette.text.disabled },
    '& .MuiInputLabel-root.Mui-error': { color: palette.error.main },
    '& .MuiInputLabel-root + .MuiInputBase-root': { mt: 0 },
    '& .MuiOutlinedInput-root': {
      minHeight: 36, backgroundColor: palette.background.paper,
      borderRadius: 'var(--app-radius-control)',
    },
    '& .MuiOutlinedInput-input': { py: 0.75, px: 1.25, fontSize: '14px' },
    '& input[aria-haspopup="dialog"]': { fontSize: 12, px: 1 },
    '& [data-segment]': { minHeight: 32, '& .MuiTypography-root': { fontSize: 13 } },
    '& .MuiOutlinedInput-notchedOutline': { top: 0 },
    '& .MuiOutlinedInput-notchedOutline legend': { display: 'none' },
    '& .MuiFormHelperText-root': { mx: 0, overflowWrap: 'anywhere' },
    '& [data-image-upload-frame]': { backgroundColor: palette.background.paper, borderStyle: 'solid' },
    '& [data-image-upload-frame][data-image-present="false"]': { height: 96, minHeight: 96 },
    '& [data-segment-indicator]': {
      backgroundColor: palette.primary.main, border: `1px solid ${palette.primary.main}`,
    },
    '& [data-segment][aria-pressed="true"]': {
      color: palette.primary.contrastText,
      '&:hover': { color: palette.primary.contrastText },
      '&.Mui-focusVisible': { outlineColor: palette.primary.main },
      '&.Mui-disabled': { color: palette.text.disabled },
    },
    '@media (forced-colors: active)': {
      '& [data-segment-indicator]': { backgroundColor: 'Highlight', borderColor: 'Highlight' },
      '& [data-segment][aria-pressed="true"]': { color: 'HighlightText', '&:hover': { color: 'HighlightText' } },
    },
  };
};

export const financeFormPaperSx: SxProps<Theme> = (theme) => {
  const palette = theme.vars?.palette ?? theme.palette;
  const canvas = palette.background.paper;
  return {
    '--app-finance-background': canvas,
    backgroundColor: canvas, backgroundImage: 'none',
    // Override the theme's glass-support rule too, so the handle and title share one solid surface.
    '@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))': {
      backgroundColor: canvas, backgroundImage: 'none',
      backdropFilter: 'none', WebkitBackdropFilter: 'none',
    },
    '& .MuiDialogTitle-root': {
      minHeight: 48, px: 2, py: 0, border: 0, backgroundColor: canvas,
      flexDirection: 'row', alignItems: 'center', textAlign: 'left',
      '& h2': { fontSize: 18, fontWeight: 600, lineHeight: 1.4, textAlign: 'left' },
      '& .MuiIconButton-root': { width: 44, height: 44, p: 1.25, alignSelf: 'center' },
    },
    '& .MuiDialogContent-root': { backgroundColor: canvas, px: 2, pb: 2, '&.MuiDialogContent-root': { pt: 0.5 } },
    '& .MuiDialogActions-root': { backgroundColor: palette.background.paper, flexDirection: 'column', gap: 0.25, pt: 0, pb: 1, '& > .MuiButton-root': { width: '100%', flex: '0 0 auto', ml: 0 }, '& [data-dialog-action=primary]': { order: -1 } },
    '@media (forced-colors: active)': {
      '--app-finance-background': 'Canvas', backgroundColor: 'Canvas',
      '& .MuiDialogTitle-root, & .MuiDialogContent-root, & .MuiDialogActions-root': { backgroundColor: 'Canvas' },
    },
  };
};
