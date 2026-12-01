'use client';

import { Backdrop, Box } from '@mui/material';
import AppMascotLoading from './AppMascotLoading';
import { glassSurface } from '@/base/theme/surfaces';

export interface AppLoadingOverlayProps {
  open: boolean;
  message?: string;
  scope?: 'screen' | 'content';
}

const AppLoadingOverlay = ({ open, message, scope = 'screen' }: AppLoadingOverlayProps) => scope === 'content' ? (
  open ? (
    <Box sx={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: 1.5, flex: 1, minHeight: 0, minWidth: 0, py: 3,
    }}>
      <AppMascotLoading message={message} />
    </Box>
  ) : null
) : (
  <Backdrop
    open={open}
    transitionDuration={250}
    sx={(theme) => ({
      ...glassSurface(theme, 'overlay'),
      zIndex: theme.zIndex.modal + 20,
      border: 0,
      backgroundImage: 'none',
      boxShadow: 'none',
      '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
    })}
  >
    <AppMascotLoading message={message} />
  </Backdrop>
);

export default AppLoadingOverlay;
