import { Box, type BoxProps } from '@mui/material';
import wordmark from '@/base/constants/brand-wordmark.json';
import { brandSurface } from '@/base/theme/surfaces';

/** Use the approved outlines with the same themed surface as selected navigation. */
export default function AppWordmark({ sx, ...props }: BoxProps) {
  const height = 440.32 * wordmark.viewBox[3] / wordmark.viewBox[2];
  return <Box
    component="svg"
    role="img"
    aria-label={wordmark.label}
    viewBox="0 0 512 512"
    {...props}
    sx={[
      (theme) => ({ ...brandSurface(theme), display: 'block', width: 44, height: 44, flexShrink: 0,
        overflow: 'hidden', borderRadius: 'var(--app-radius-control)' }),
      ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
    ]}
  >
    <svg viewBox={wordmark.viewBox.join(' ')} x="35.84" y={(512 - height) / 2} width="440.32" height={height} fill="currentColor">
      {wordmark.glyphs.map(({ x, y, d }, index) => <path key={index} d={d} transform={`translate(${x} ${-y}) scale(1 -1)`} />)}
    </svg>
  </Box>;
}
