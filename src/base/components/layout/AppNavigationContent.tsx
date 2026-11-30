'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import { useAppNavigation } from '@/base/providers/AppNavigationProvider';
import { contentColumn } from '@/base/theme/content-layout';
import { usePathname } from 'next/navigation';
import { isSameTabSection } from '@/base/utils/tab-section';
import AppLoadingOverlay from '../ui/AppLoadingOverlay';

interface AppNavigationContentProps {
  children: ReactNode;
  contained: boolean;
  preserveTabs?: boolean;
  scope?: 'page' | 'section';
}

export default function AppNavigationContent({ children, contained, preserveTabs = false, scope = 'page' }: AppNavigationContentProps) {
  const { isNavigating: pending, pathname: destination } = useAppNavigation();
  const pathname = usePathname();
  const isNavigating = pending && !(preserveTabs && isSameTabSection(pathname, destination));
  return <Box aria-busy={isNavigating} sx={{ ...contentColumn, ...(contained && { flex: '1 1 0', overflow: 'hidden' }),
    // Match the data-loading boundary so the loader keeps its center at handoff.
    pb: isNavigating && scope === 'page' ? 'var(--app-bottom-navigation-space, 0px)' : 0 }}>
    <Box hidden={isNavigating} inert={isNavigating}
      sx={{ ...contentColumn, display: isNavigating ? 'none' : 'flex', ...(contained && { flex: '1 1 0', overflow: 'hidden' }) }}>
      {children}
    </Box>
    <AppLoadingOverlay open={isNavigating} scope="content" />
  </Box>;
}
