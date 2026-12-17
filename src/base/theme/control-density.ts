/** Compact filters and the more prominent trip tabs share a 44px pointer target. */
export const compactSearchFieldSx = {
  '& .MuiOutlinedInput-root.MuiInputBase-root': {
    height: 36, minHeight: 36, fontSize: { xs: 13, sm: 13 },
    '&.MuiInputBase-adornedStart': { paddingLeft: '10px' },
    '& .MuiInputAdornment-positionStart .MuiSvgIcon-root': { fontSize: 16 },
  },
  '& .MuiOutlinedInput-input': { fontSize: { xs: 13, sm: 13 } },
} as const;

export const compactFilterChipSx = {
  minHeight: 32,
  fontSize: { xs: 11.5, sm: 12 },
  '&::after': { top: -6, bottom: -6 },
} as const;

export const tripTabButtonSx = {
  minHeight: 36, px: 0.75, py: 0.5, gap: 0.5,
  '&::before': { top: -4, bottom: -4 },
  '& > .MuiSvgIcon-root': { fontSize: 18 },
  '& .MuiTypography-root': { fontSize: 12, lineHeight: 1.5 },
} as const;
