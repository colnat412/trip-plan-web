'use client';

import { useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { contentColumn } from '@/base/theme/content-layout';
import { PAGE_GUTTERS } from '@/base/theme/layout';
import { keyframes } from '@mui/material/styles';
import { Box, type SxProps, type Theme } from '@mui/material';
import AppPageContainer from './AppPageContainer';
import AppPageLoadingProvider from '@/base/providers/AppPageLoadingProvider';
import { getTabIndex, isSameTabSection } from '@/base/utils/tab-section';
import AppNavigationContent from './AppNavigationContent';

// Fade content without shifting the layout or viewport-fixed actions.
const revealContent = keyframes`from { opacity: 0.35; } to { opacity: 1; }`;

/** Navigation stays mounted in the layout; only the body participates in loading. */
interface AppTabSectionProps {
  navigation: ReactNode;
  children: ReactNode;
  contained?: boolean;
  navigationSx?: SxProps<Theme>;
}

export default function AppTabSection({ navigation, children, contained = false, navigationSx }: AppTabSectionProps) {
  const pathname = usePathname();
  const [visit, setVisit] = useState({ pathname, direction: 0 });
  if (visit.pathname !== pathname) {
    const direction = isSameTabSection(visit.pathname, pathname)
      ? Math.sign(getTabIndex(pathname) - getTabIndex(visit.pathname)) : 0;
    setVisit({ pathname, direction });
  }
  return (
    <AppPageContainer sx={{ flex: '1 1 0', minHeight: 0, overflow: 'hidden', ...(!contained && { pb: 0 }),
      // The itinerary scrolls underneath its floating mobile dock. Clearance
      // belongs at the end of that scroll, rather than in a fixed bottom strip.
      ...(contained && pathname === '/plan' && { pb: { xs: 0, lg: PAGE_GUTTERS.lg } }),
    }}>
      <Box data-tab-navigation sx={[{
        flexShrink: 0,
      }, ...(Array.isArray(navigationSx) ? navigationSx : navigationSx ? [navigationSx] : [])]}>
        {navigation}
      </Box>
      <AppNavigationContent contained scope="section">
      <AppPageLoadingProvider scope="section" contained>
        <Box key={pathname} data-tab-scroll-body={contained ? undefined : true} sx={{
          ...contentColumn, position: 'relative', flex: '1 1 0',
          overflowY: contained ? 'hidden' : 'auto',
          overscrollBehaviorY: 'contain',
          scrollbarGutter: contained ? undefined : 'stable',
          pb: contained ? 0 : theme => ({
            xs: `calc(${theme.spacing(PAGE_GUTTERS.xs)} + var(--app-bottom-navigation-space, 0px))`,
            sm: `calc(${theme.spacing(PAGE_GUTTERS.sm)} + var(--app-bottom-navigation-space, 0px))`,
            lg: `calc(${theme.spacing(PAGE_GUTTERS.lg)} + var(--app-bottom-navigation-space, 0px))`,
          }),
          animation: visit.direction === 0 ? 'none' : `${revealContent} 220ms cubic-bezier(0.2, 0, 0, 1)`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}>
          {contained ? children : <Box sx={contentColumn}>{children}</Box>}
        </Box>
      </AppPageLoadingProvider>
      </AppNavigationContent>
    </AppPageContainer>
  );
}
