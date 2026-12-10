'use client';

import { Box } from '@mui/material';
import { usePathname } from 'next/navigation';
import { useCallback, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

import AppTopBar from './AppTopBar';
import AppTripBar from './AppTripBar';
import AppTripWorkspaceHeader from './AppTripWorkspaceHeader';
import AppPullToRefreshIndicator from './AppPullToRefreshIndicator';
import usePullToRefresh from '@/base/hooks/use-pull-to-refresh';
import NotificationProvider from '@/features/notification/context/NotificationProvider';
import NotificationTargetContent from '@/features/notification/components/NotificationTargetContent';
import AppDesktopSidebar from './AppDesktopSidebar';
import AppTripWorkspace from './AppTripWorkspace';
import AppBottomNavigation from './AppBottomNavigation';
import AppCreateTripButton from './AppCreateTripButton';
import CreateTripHost from './CreateTripHost';
import TripMembersHost from './TripMembersHost';
import GlobalLoadingHost from './GlobalLoadingHost';
import { TripProvider } from '@/features/trip/context/TripContext';
import { UserProvider } from '@/features/user/context/UserContext';
import { PUBLIC_AUTH_PATHS, PUBLIC_PATHS } from '@/base/constants';
import PolicyAcceptanceGate from '@/features/legal/components/PolicyAcceptanceGate';
import FirstVisitGuide from '@/features/onboarding/components/FirstVisitGuide';
import { getTabSection, isSameTabSection } from '@/base/utils/tab-section';
import { DESKTOP_NAV_BREAKPOINT } from './navigation/config';
import AppPageLoadingProvider from '@/base/providers/AppPageLoadingProvider';
import { contentColumn } from '@/base/theme/content-layout';
import { pageBackground } from '@/base/theme/page-background';
import { isProfilePath } from '@/base/utils/navigation';
import AppNavigationContent from './AppNavigationContent';
import AppMobileHeaderProvider from '@/base/providers/AppMobileHeaderProvider';
import { PAGE_GUTTERS } from '@/base/theme/layout';

export interface AppShellProps {
  children: ReactNode;
  hasSession?: boolean;
  sidebarDisabledPaths?: readonly string[];
}

const AppShell = ({
  children,
  hasSession = false,
  sidebarDisabledPaths = [],
}: AppShellProps) => {
  const pathname = usePathname();
  const tabSection = getTabSection(pathname);
  const containedContent = ['/plan', '/notes', '/explore'].includes(pathname);
  const tripWorkspace = ['/plan', '/expenses', '/settlement', '/notes'].includes(pathname);
  const showDesktopCreateTrip = pathname === '/overview' || pathname === '/trips';
  const mainRef = useRef<HTMLElement | null>(null);
  const [mainElement, setMainElement] = useState<HTMLElement | null>(null);
  const attachMain = useCallback((element: HTMLElement | null) => {
    mainRef.current = element;
    setMainElement(element);
  }, []);
  const isItinerary = pathname === '/plan' || pathname.startsWith('/export/plan/');
  const pullToRefresh = usePullToRefresh(mainElement, pathname, undefined, !isItinerary && pathname !== '/explore');
  const previousPath = useRef(pathname);
  useLayoutEffect(() => {
    const keepScroll = isSameTabSection(previousPath.current, pathname);
    previousPath.current = pathname;
    if (keepScroll && pathname !== '/plan') return;
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
      mainRef.current.scrollLeft = 0;
    }
  }, [pathname]);
  const showNavigation = !sidebarDisabledPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
  const isPublic = [...PUBLIC_AUTH_PATHS, ...PUBLIC_PATHS].some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
  const isLibrary =
    pathname === '/explore' || pathname === '/templates' || pathname.startsWith('/templates/');
  const renderFrame = (withAccount: boolean) => (
    <AppMobileHeaderProvider active={withAccount}>
    <Box
      sx={(theme) => ({
        display: 'flex',
        flexDirection: 'column',
        [theme.breakpoints.up(DESKTOP_NAV_BREAKPOINT)]: {
          flexDirection: 'row',
          ...(withAccount && showDesktopCreateTrip && { '--app-floating-action-space': '72px' }),
        },
        bgcolor: 'background.paper',
        height: '100dvh',
        overflow: 'hidden',
        minWidth: 0,
        '--app-page-surface': pageBackground(theme).backgroundColor,
        [theme.breakpoints.down(DESKTOP_NAV_BREAKPOINT)]: {
          '--app-bottom-navigation-height': '56px',
          '--app-bottom-navigation-space': 'calc(var(--app-bottom-navigation-height) + 12px + env(safe-area-inset-bottom, 0px))',
        },
      })}
    >
      {withAccount && <AppDesktopSidebar />}
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0, minHeight: 0, height: '100%' }}>
      <AppTopBar guest={!withAccount} />
      <AppPullToRefreshIndicator {...pullToRefresh} />
      <Box
        component="main"
        ref={attachMain}
        id="main-content"
        tabIndex={-1}
        sx={(theme) => ({
          ...pageBackground(theme),
          ...contentColumn,
          flex: 1,
          overflowY: pathname === '/plan' ? 'hidden' : 'auto',
          scrollbarGutter: 'stable both-edges',
          overscrollBehaviorY: 'contain',
          scrollPaddingBottom: 'var(--app-bottom-navigation-space, 0px)',
          pl: 'env(safe-area-inset-left, 0px)',
          pr: 'env(safe-area-inset-right, 0px)',
          ...(withAccount && pathname !== '/explore' && {
            pt: { xs: 'env(safe-area-inset-top, 0px)', sm: 0 },
          }),
        })}
      >
        {/* Keep the original inline mobile header outside body loading. */}
        {withAccount && (pathname === '/overview' || tripWorkspace) && <Box
          data-mobile-trip-header
          sx={{ display: { xs: 'flex', sm: 'none' }, flexDirection: 'column', flexShrink: 0, minWidth: 0, p: PAGE_GUTTERS, pb: 0 }}
        >
          {tripWorkspace ? <AppTripWorkspaceHeader selectable /> : <AppTripBar />}
        </Box>}
        <AppNavigationContent contained={containedContent} preserveTabs>
        <AppPageLoadingProvider contained={containedContent}>
          <NotificationTargetContent>
            {tripWorkspace && withAccount ? <AppTripWorkspace>{children}</AppTripWorkspace> : children}
          </NotificationTargetContent>
          {withAccount && !tabSection && !isLibrary && !isProfilePath(pathname) && <GlobalLoadingHost />}
        </AppPageLoadingProvider>
        </AppNavigationContent>
      </Box>
      <AppBottomNavigation guest={!withAccount} />
      {withAccount && showDesktopCreateTrip && <Box sx={(theme) => ({
        display: 'none',
        [theme.breakpoints.up(DESKTOP_NAV_BREAKPOINT)]: { display: 'flex' },
        position: 'fixed',
        right: 'max(16px, env(safe-area-inset-right, 0px))',
        bottom: 'max(16px, env(safe-area-inset-bottom, 0px))',
        zIndex: theme.zIndex.appBar + 1,
      })}><AppCreateTripButton /></Box>}
      {withAccount && <CreateTripHost />}
      {withAccount && <TripMembersHost />}
      </Box>
    </Box>
    </AppMobileHeaderProvider>
  );
  if (isLibrary && !hasSession) {
    return renderFrame(false);
  }
  if (isPublic && !isLibrary) {
    return <>{children}</>;
  }

  return (
    <UserProvider>
      <PolicyAcceptanceGate bypass={isLibrary}>
        {isLibrary || showNavigation ? <TripProvider><NotificationProvider>
          {renderFrame(true)}
          {showNavigation && <FirstVisitGuide />}
        </NotificationProvider></TripProvider> : children}
      </PolicyAcceptanceGate>
    </UserProvider>
  );
};

export default AppShell;
