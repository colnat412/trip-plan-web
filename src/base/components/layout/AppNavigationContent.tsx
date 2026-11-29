'use client';

import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import { useAppNavigation } from '@/base/providers/AppNavigationProvider';
import { contentColumn } from '@/base/theme/content-layout';
import { usePathname } from 'next/navigation';
import { isSameTabSection } from '@/base/utils/tab-section';
import AppLoadingOverlay from '../ui/AppLoadingOverlay';

export default function AppNavigationContent({ children, contained, preserveTabs = false }: { children: ReactNode; contained: boolean; preserveTabs?: boolean }) {
  const { isNavigating: pending, pathname: destination } = useAppNavigation();
  const pathname = usePathname();
  const isNavigating = pending && !(preserveTabs && isSameTabSection(pathname, destination));
  return <Box aria-busy={isNavigating} sx={{ ...contentColumn, ...(contained && { flex: '1 1 0', overflow: 'hidden' }) }}>
    <Box hidden={isNavigating} inert={isNavigating}
      sx={{ ...contentColumn, display: isNavigating ? 'none' : 'flex', ...(contained && { flex: '1 1 0', overflow: 'hidden' }) }}>
      {children}
    </Box>
    <AppLoadingOverlay open={isNavigating} scope="content" />
  </Box>;
}
