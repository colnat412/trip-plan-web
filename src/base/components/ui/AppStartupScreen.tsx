'use client';

import { Box, Stack } from '@mui/material';
import AppWordmark from './AppWordmark';
import FlightRoundedIcon from '@mui/icons-material/FlightRounded';
import { useTranslations } from 'next-intl';
import { LOADING_INDICATOR_SIZE } from '@/base/constants/loading';

const AppStartupScreen = () => {
  const t = useTranslations('loading');

  return (
    <Box
      role="status"
      aria-label={t('startup')}
      aria-live="polite"
      sx={(theme) => ({
        position: 'fixed',
        inset: 0,
        zIndex: theme.zIndex.modal + 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.paper',
        color: 'text.primary',
        px: 'max(24px, env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px))',
        py: 'max(24px, env(safe-area-inset-top, 0px), env(safe-area-inset-bottom, 0px))',
      })}
    >
      <Stack
        spacing={3}
        sx={{ alignItems: 'center', width: '100%', maxWidth: 280 }}
      >
        <AppWordmark sx={{ width: 64, height: 64 }} />
        <Box
          aria-hidden="true"
          sx={{
            width: 160,
            maxWidth: '100%',
            height: 32,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              width: '100%',
              borderTop: '1px dashed',
              borderColor: 'divider',
            }}
          />
          <Box
            component="span"
            sx={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'primary.main',
              animation: 'startup-flight 2s linear infinite',
              '@keyframes startup-flight': {
                from: { transform: 'translateX(-60%)' },
                to: { transform: 'translateX(60%)' },
              },
              '@media (prefers-reduced-motion: reduce)': {
                animation: 'none',
                transform: 'none',
              },
            }}
          >
            <FlightRoundedIcon
              sx={{
                fontSize: LOADING_INDICATOR_SIZE,
                transform: 'rotate(90deg)',
                bgcolor: 'background.paper',
              }}
            />
          </Box>
        </Box>
      </Stack>
    </Box>
  );
};

export default AppStartupScreen;
