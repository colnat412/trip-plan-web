'use client';

import { Box } from '@mui/material';
import { useCallback } from 'react';
import { useMobileHeader } from '@/base/providers/AppMobileHeaderProvider';
import { DESKTOP_NAV_BREAKPOINT } from './navigation/config';

/** Keep a single notification controller while its button lives in the mobile dock. */
export default function AppNotificationDockSlot() {
  const header = useMobileHeader();
  const registerActionContainer = header?.registerActionContainer;
  const attach = useCallback((element: HTMLDivElement | null) => {
    registerActionContainer?.(element);
  }, [registerActionContainer]);
  if (!header?.active) return null;

  return <Box ref={attach} sx={theme => ({
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    width: 44, height: 44, flexShrink: 0,
    [theme.breakpoints.up(DESKTOP_NAV_BREAKPOINT)]: { display: 'none' },
  })} />;
}
