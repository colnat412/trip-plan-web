'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppTripWorkspaceHeader from './AppTripWorkspaceHeader';
import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import AppBrand from './AppBrand';
import NotificationBell from '@/features/notification/components/NotificationBell';
import { AppButton } from '@/base/components/ui';
import AppTripBar from './AppTripBar';
import AppDesktopNavigation from './AppDesktopNavigation';
import { isProfilePath } from '@/base/utils/navigation';
import { glassSurface } from '@/base/theme/surfaces';
import { useMobileHeader } from '@/base/providers/AppMobileHeaderProvider';
import { PAGE_GUTTERS } from '@/base/theme/layout';
import { DESKTOP_NAV_BREAKPOINT } from './navigation/config';

interface AppTopBarProps { guest?: boolean }

const AppTopBar = ({ guest = false }: AppTopBarProps) => {
  const t = useTranslations('navigation');
  const pathname = usePathname();
  const mobileHeader = useMobileHeader();
  const discovery = ['/explore', '/templates', '/saved-templates', '/my-templates'].some(path => pathname === path || pathname.startsWith(`${path}/`));
  const workspace = !guest && ['/plan', '/expenses', '/settlement', '/notes'].includes(pathname);
  return (
    <Box
      component="header"
      sx={(theme) => ({
        ...glassSurface(theme, 'navigation'),
        flexShrink: 0,
        display: mobileHeader?.active ? { xs: 'none', sm: 'flex' } : 'flex',
        justifyContent: 'center',
        border: 0,
        boxShadow: 'none',
        borderBottom: 1,
        borderColor: 'divider',
        pt: 'env(safe-area-inset-top, 0px)',
        pl: 'env(safe-area-inset-left, 0px)',
        pr: 'env(safe-area-inset-right, 0px)',
      })}
    >
      <Box
        sx={{
          width: '100%',
          minWidth: 0,
          minHeight: 64,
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
          {workspace ? <AppTripWorkspaceHeader /> : <><Box
            component={Link}
            href={pathname === '/explore' ? '/' : '/overview'}
            aria-label={t('homeLink')}
            sx={(theme) => ({
              display: 'inline-flex',
              ...(!guest && { [theme.breakpoints.up(DESKTOP_NAV_BREAKPOINT)]: { display: 'none' } }),
              minHeight: 44,
              alignItems: 'center',
              flexShrink: 0,
              borderRadius: 'var(--app-radius-control)',
              '&:focus-visible': {
                outline: '2px solid',
                outlineColor: 'primary.main',
              },
            })}
          >
            <AppBrand compactOnMobile showTag={false} />
          </Box>
          {!guest && !discovery && !isProfilePath(pathname) && <AppTripBar />}</>}
        </Box>
        {guest && <AppDesktopNavigation />}
        {!guest && <NotificationBell buttonContainer={mobileHeader?.actionContainer} />}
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
