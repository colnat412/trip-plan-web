'use client';

import type { ReactNode } from 'react';
import { Box, Stack } from '@mui/material';
import AppBrand from '@/base/components/layout/AppBrand';
import AppPreferencesMenu from '@/base/components/preferences/AppPreferencesMenu';
import AppMascot from '@/base/components/ui/AppMascot';
import { PAGE_GUTTERS } from '@/base/theme/layout';
import { glassSurface } from '@/base/theme/surfaces';

interface AuthLayoutProps {
  children: ReactNode;
  showMascot?: boolean;
  desktopFormWidth?: number;
  desktopCard?: boolean;
}

export default function AuthLayout({ children, showMascot = true, desktopFormWidth = 400, desktopCard = false }: AuthLayoutProps) {
  return <Stack component="section" sx={(theme) => ({
      minHeight: '100svh', width: '100%', bgcolor: desktopCard ? { xs: 'background.paper', lg: 'background.default' } : 'background.paper', alignItems: 'center',
      flex: 1, minWidth: 0,
      px: PAGE_GUTTERS,
      pt: 'max(16px, env(safe-area-inset-top, 0px))',
      pb: 'max(24px, env(safe-area-inset-bottom, 0px))',
      ...(desktopCard && {
        [theme.breakpoints.up('lg')]: {
          backgroundImage: `radial-gradient(ellipse at 50% 40%, color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).primary.main} 7%, transparent), transparent 65%)`,
        },
      }),
    })}>
      <Stack direction="row" sx={{ width: '100%', maxWidth: { xs: 400, lg: desktopCard ? 1200 : desktopFormWidth }, alignItems: 'center', justifyContent: showMascot ? 'space-between' : 'flex-end', gap: 2 }}>
        {showMascot && <AppBrand showTag={false} />}
        <AppPreferencesMenu />
      </Stack>
      <Box sx={{
        display: 'flex', flexDirection: 'column', flex: '1 0 auto', width: '100%',
        justifyContent: showMascot ? 'center' : 'flex-start', alignItems: 'center',
        py: { xs: 2, sm: 4 },
      }}>
        <Box sx={(theme) => ({
          display: 'flex', flexDirection: 'column', gap: 1.5, width: '100%', minWidth: 0,
          maxWidth: { xs: 400, lg: desktopFormWidth + (desktopCard ? 56 : 0) },
          ...(desktopCard && {
            [theme.breakpoints.up('lg')]: {
              ...glassSurface(theme, 'panel', { opacity: 88, blur: 18 }),
              padding: '28px',
              borderColor: `color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).divider} 35%, transparent)`,
              borderRadius: 'var(--app-radius-panel)',
              boxShadow: `inset 0 1px 0 color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).common.white} 35%, transparent), 0 8px 32px color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).common.black} 5%, transparent)`,
            },
          }),
        })}>
        {showMascot && <Box sx={{ display: 'flex', justifyContent: 'center' }}><AppMascot mood="welcome" size={72} /></Box>}
        {children}
        </Box>
      </Box>
  </Stack>;
}
