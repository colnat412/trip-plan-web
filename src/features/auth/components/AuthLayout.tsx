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
  inlinePreferences?: boolean;
  mobileShowMascot?: boolean;
}

export default function AuthLayout({ children, showMascot = true, desktopFormWidth = 400, desktopCard = false, inlinePreferences = false, mobileShowMascot = true }: AuthLayoutProps) {
  const mobileWelcome = inlinePreferences ? mobileShowMascot : showMascot;
  return <Stack component="section" sx={(theme) => ({
      minHeight: '100svh', width: '100%', bgcolor: desktopCard ? { xs: 'background.paper', sm: 'background.default' } : 'background.paper', alignItems: 'center',
      flex: 1, minWidth: 0,
      px: PAGE_GUTTERS,
      pt: 'max(16px, env(safe-area-inset-top, 0px))',
      pb: 'max(24px, env(safe-area-inset-bottom, 0px))',
      ...(desktopCard && {
        [theme.breakpoints.up('sm')]: {
          backgroundImage: `radial-gradient(ellipse at 50% 40%, color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).primary.main} 7%, transparent), transparent 65%)`,
        },
      }),
    })}>
      {inlinePreferences && <Stack direction="row" spacing={2} sx={{ display: { xs: 'flex', sm: 'none' }, width: '100%', maxWidth: 400, alignItems: 'center', justifyContent: mobileWelcome ? 'space-between' : 'flex-end' }}>
        {mobileWelcome && <AppBrand showTag={false} />}
        <AppPreferencesMenu />
      </Stack>}
      {!inlinePreferences && <Stack direction="row" sx={{ width: '100%', maxWidth: { xs: 400, lg: desktopCard ? 1200 : desktopFormWidth }, alignItems: 'center', justifyContent: showMascot ? 'space-between' : 'flex-end', gap: 2 }}>
        {showMascot && <AppBrand showTag={false} />}
        <AppPreferencesMenu />
      </Stack>}
      <Box sx={{
        display: 'flex', flexDirection: 'column', flex: '1 0 auto', width: '100%',
        justifyContent: { xs: mobileWelcome ? 'center' : 'flex-start', sm: showMascot || inlinePreferences ? 'center' : 'flex-start' }, alignItems: 'center',
        py: { xs: 2, sm: 4 },
      }}>
        <Box sx={(theme) => ({
          display: 'flex', flexDirection: 'column', gap: 1.5, width: '100%', minWidth: 0,
          maxWidth: { xs: 400, sm: desktopFormWidth + (desktopCard ? 56 : 0) },
          ...(desktopCard && {
            [theme.breakpoints.up('sm')]: {
              ...glassSurface(theme, 'panel', { opacity: 88, blur: 18 }),
              padding: '28px',
              borderColor: `color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).divider} 35%, transparent)`,
              borderRadius: 'var(--app-radius-panel)',
              boxShadow: `inset 0 1px 0 color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).common.white} 35%, transparent), 0 8px 32px color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).common.black} 5%, transparent)`,
            },
          }),
        })}>
        {showMascot && <Box sx={{ display: 'flex', justifyContent: 'center' }}><AppMascot mood="welcome" size={72} /></Box>}
        {inlinePreferences && mobileWelcome && <Box sx={{ display: { xs: 'flex', sm: 'none' }, justifyContent: 'center' }}>
          <AppMascot mood="welcome" size={72} />
        </Box>}
        {inlinePreferences && <Stack direction="row" spacing={2} sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', justifyContent: 'space-between' }}>
          <AppBrand showTag={false} />
          <AppPreferencesMenu />
        </Stack>}
        {children}
        </Box>
      </Box>
  </Stack>;
}
