'use client';

import { Backdrop, Box } from '@mui/material';
import AppMascotLoading from './AppMascotLoading';
import useStartupLoading from '@/base/hooks/use-startup-loading';
import AppLoadingIndicator from './AppLoadingIndicator';
import { glassSurface } from '@/base/theme/surfaces';

export interface AppLoadingOverlayProps {
  open: boolean;
  message?: string;
  scope?: 'screen' | 'content';
  variant?: 'page' | 'component';
}

const AppLoadingOverlay = ({ open, message, scope = 'screen', variant = 'page' }: AppLoadingOverlayProps) => {
  const starting = useStartupLoading(open);
  if (starting) return null;
  return scope === 'content' ? (
    open ? (
      <Box sx={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: 1.5, flex: 1, minHeight: 0, minWidth: 0, py: 3,
      }}>
        {variant === 'component' ? <AppLoadingIndicator /> : <AppMascotLoading message={message} />}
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
      {variant === 'component' ? <AppLoadingIndicator /> : <AppMascotLoading message={message} />}
    </Backdrop>
  );
};

export default AppLoadingOverlay;
