'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import AppBrand from './AppBrand';
import NotificationBell from '@/features/notification/components/NotificationBell';
import { AppButton } from '@/base/components/ui';
import AppDesktopNavigation from './AppDesktopNavigation';
import { PAGE_GUTTERS } from '@/base/theme/layout';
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
      sx={(theme) => ({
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
      })}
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
        {!guest && <NotificationBell />}
        {guest ? (
          <AppButton component={Link} href="/login" intent="secondary" size="small">
            {t('signIn')}
          </AppButton>
        ) : null}
      </Box>
    </Box>
  );
};
export default AppTopBar;
