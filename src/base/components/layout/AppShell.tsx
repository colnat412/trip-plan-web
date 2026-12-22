'use client';

import { Box } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import { usePathname } from 'next/navigation';
import { useCallback, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

import AppTopBar from './AppTopBar';
import AppPullToRefreshIndicator from './AppPullToRefreshIndicator';
import usePullToRefresh from '@/base/hooks/use-pull-to-refresh';
import NotificationProvider from '@/features/notification/context/NotificationProvider';
import NotificationTargetContent from '@/features/notification/components/NotificationTargetContent';
import AppDesktopSidebar from './AppDesktopSidebar';
import AppTripWorkspace from './AppTripWorkspace';
import AppBottomNavigation from './AppBottomNavigation';
import AppCreateTripButton from './AppCreateTripButton';
import CreateTripHost from './CreateTripHost';
import AssistantHost from '@/features/assistant/AssistantHost';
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
import LiquidGlassMaterials from './LiquidGlassMaterials';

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
  const { mode, systemMode } = useColorScheme();
  const materialTheme = (mode === 'system' ? systemMode : mode) === 'dark' ? 'dark' : 'light';
  const tabSection = getTabSection(pathname);
  const tripWorkspace = ['/plan', '/expenses', '/settlement', '/notes'].includes(pathname);
  const liquidActive = tripWorkspace || pathname === '/profile' || pathname === '/explore';
  const containedContent = tripWorkspace || pathname === '/explore';
  const showDesktopCreateTrip = pathname === '/overview' || pathname === '/trips';
  const mainRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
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
      ref={frameRef}
      data-vivu-liquid={liquidActive ? '' : undefined}
      data-theme={liquidActive ? materialTheme : undefined}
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
      <Box data-liquid-canvas sx={theme => ({ ...pageBackground(theme), display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0, minHeight: 0, height: '100%' })}>
      {pathname !== '/explore' && <AppTopBar guest={!withAccount} />}
      <AppPullToRefreshIndicator {...pullToRefresh} />
      <Box
        component="main"
        ref={attachMain}
        id="main-content"
        tabIndex={-1}
        sx={{
          ...contentColumn,
          flex: 1,
          overflowY: tripWorkspace ? 'hidden' : 'auto',
          scrollbarGutter: 'stable both-edges',
          overscrollBehaviorY: 'contain',
          scrollPaddingBottom: 'var(--app-bottom-navigation-space, 0px)',
          pl: 'env(safe-area-inset-left, 0px)',
          pr: 'env(safe-area-inset-right, 0px)',
        }}
      >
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
      {withAccount && <AssistantHost />}
      {withAccount && <TripMembersHost />}
      </Box>
      <LiquidGlassMaterials scope={frameRef} active={liquidActive} materialTheme={materialTheme} />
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
