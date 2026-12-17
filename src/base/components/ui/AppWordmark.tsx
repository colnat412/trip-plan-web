import { Box, type BoxProps } from '@mui/material';
import wordmark from '@/base/constants/brand-wordmark.json';
import { brandSurface } from '@/base/theme/surfaces';

/** Use the approved outlines with the same themed surface as selected navigation. */
export default function AppWordmark({ sx, variant = 'icon', ...props }: BoxProps & { variant?: 'icon' | 'wordmark' }) {
  const inline = variant === 'wordmark';
  const height = 440.32 * wordmark.viewBox[3] / wordmark.viewBox[2];
  const glyphs = wordmark.glyphs.map(({ x, y, d }, index) => <path key={index} d={d} transform={`translate(${x} ${-y}) scale(1 -1)`} />);
  return <Box
    component="svg"
    role="img"
    aria-label={wordmark.label}
    viewBox={inline ? wordmark.viewBox.join(' ') : '0 0 512 512'}
    {...props}
    sx={[
      (theme) => ({ ...brandSurface(theme), display: 'block', width: 44, height: 44, flexShrink: 0,
        overflow: 'hidden', borderRadius: 'var(--app-radius-control)',
        ...(inline && { backgroundColor: 'transparent', backgroundImage: 'none', border: 0, boxShadow: 'none', borderRadius: 0, color: (theme.vars?.palette ?? theme.palette).primary.main }) }),
      ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
    ]}
  >
    {inline ? <g fill="currentColor">{glyphs}</g> : <svg viewBox={wordmark.viewBox.join(' ')} x="35.84" y={(512 - height) / 2} width="440.32" height={height} fill="currentColor">
      {glyphs}
    </svg>}
  </Box>;
}
