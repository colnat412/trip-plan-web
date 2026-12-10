import { Box, type BoxProps } from '@mui/material';
import { APP_LOGO_SRC } from '@/base/constants/brand';

/** Every in-app logo uses the same artwork and colors as the app icon. */
export default function AppWordmark({ sx, ...props }: BoxProps) {
  return <Box
    component="img"
    src={APP_LOGO_SRC}
    alt="ViVu"
    {...props}
    sx={[
      { display: 'block', width: '2.31em', height: '2.31em', flexShrink: 0, borderRadius: 'var(--app-radius-control)' },
      ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
    ]}
  />;
}
