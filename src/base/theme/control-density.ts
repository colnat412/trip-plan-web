/** Compact filters and the more prominent trip tabs share a 44px pointer target. */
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
