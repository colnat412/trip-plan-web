'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppTripWorkspaceHeader from './AppTripWorkspaceHeader';
import { Box, IconButton, Tooltip } from '@mui/material';
import { useTranslations } from 'next-intl';
import AppBrand from './AppBrand';
import NotificationBell from '@/features/notification/components/NotificationBell';
import { AppButton } from '@/base/components/ui';
import AppDesktopNavigation from './AppDesktopNavigation';
import AppProfileNavigationAvatar from './AppProfileNavigationAvatar';
import { PAGE_GUTTERS } from '@/base/theme/layout';
import { isProfilePath } from '@/base/utils/navigation';
import { navigationGlassSurface } from '@/base/theme/navigation-materials';

interface AppTopBarProps { guest?: boolean }

const AppTopBar = ({ guest = false }: AppTopBarProps) => {
  const t = useTranslations('navigation');
  const pathname = usePathname();
  return (
    <Box
      component="header"
      data-liquid-region="header"
      data-liquid-skip
      sx={(theme) => {
        const tripSurface = {
          ...navigationGlassSurface(theme),
          borderRadius: 'var(--app-radius-control)',
          color: (theme.vars?.palette ?? theme.palette).text.primary,
        };
        return {
          bgcolor: 'transparent',
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          border: 0,
          boxShadow: 'none',
          pt: 'env(safe-area-inset-top, 0px)',
          pl: 'env(safe-area-inset-left, 0px)',
          pr: 'env(safe-area-inset-right, 0px)',
          '&&& .MuiIconButton-root': {
            ...navigationGlassSurface(theme),
            width: 44,
            height: 44,
            minHeight: 44,
            borderRadius: '50%',
            WebkitTapHighlightColor: 'transparent',
            '&.Mui-focusVisible': {
              outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2,
            },
          },
          '&& [data-liquid-surface="trip"]': {
            ...tripSurface,
            WebkitTapHighlightColor: 'transparent',
            '&:hover, &:active': tripSurface,
          },
        };
      }}
    >
      <Box
        sx={{
          width: '100%',
          minWidth: 0,
          minHeight: 52,
          px: PAGE_GUTTERS,
          py: 0.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: { xs: 1, sm: 2 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 1, sm: 2, lg: 3 },
            flex: 1,
            minWidth: 0,
          }}
        >
          <Box
            component={Link}
            href={pathname === '/explore' ? '/' : '/overview'}
            aria-label={t('homeLink')}
            sx={{
              display: 'inline-flex',
              minHeight: 44,
              alignItems: 'center',
              flexShrink: 0,
              borderRadius: 'var(--app-radius-control)',
              '&:focus-visible': {
                outline: '2px solid',
                outlineColor: 'primary.main',
              },
            }}
          >
            <AppBrand wordmarkOnly showTag={false} />
          </Box>
        </Box>
        {guest && <AppDesktopNavigation />}
        {!guest && <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <NotificationBell />
          <Tooltip title={t('account')}>
            <IconButton component={Link} href="/profile" aria-label={t('account')}
              sx={{ width: 44, height: 44 }}>
              <AppProfileNavigationAvatar />
            </IconButton>
          </Tooltip>
        </Box>}
        {guest ? (
          <AppButton component={Link} href="/login" intent="secondary" size="small">
            {t('signIn')}
          </AppButton>
        ) : null}
      </Box>
      {!guest && !isProfilePath(pathname) && <Box sx={{ px: PAGE_GUTTERS, pb: 0.5, minWidth: 0 }}>
        <AppTripWorkspaceHeader />
      </Box>}
    </Box>
  );
};
export default AppTopBar;
