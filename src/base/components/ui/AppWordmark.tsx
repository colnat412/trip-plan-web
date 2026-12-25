import { Box, type BoxProps } from '@mui/material';
import wordmark from '@/base/constants/brand-wordmark.json';
import { APP_PRIMARY_COLORS } from '@/base/constants/brand';

/** Keep the original ViVu colors in both color schemes. */
export default function AppWordmark({ sx, ...props }: BoxProps) {
  const height = 440.32 * wordmark.viewBox[3] / wordmark.viewBox[2];
  const glyphs = wordmark.glyphs.map(({ x, y, d }, index) => <path key={index} d={d} transform={`translate(${x} ${-y}) scale(1 -1)`} />);
  return <Box
    component="svg"
    role="img"
    aria-label={wordmark.label}
    viewBox="0 0 512 512"
    {...props}
    sx={[
      {
        display: 'block', width: 44, height: 44, flexShrink: 0, overflow: 'hidden',
        borderRadius: 'var(--app-radius-control)',
        backgroundColor: APP_PRIMARY_COLORS.main,
        color: APP_PRIMARY_COLORS.contrastText,
      },
      ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
    ]}
  >
    <svg viewBox={wordmark.viewBox.join(' ')} x="35.84" y={(512 - height) / 2} width="440.32" height={height} fill="currentColor">
      {glyphs}
    </svg>
  </Box>;
}
