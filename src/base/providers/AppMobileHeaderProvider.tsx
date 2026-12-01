'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { DESKTOP_NAV_BREAKPOINT } from '@/base/components/layout/navigation/config';

interface MobileHeaderContextValue {
  active: boolean;
  actionContainer: HTMLElement | null;
  registerActionContainer: (element: HTMLElement | null) => void;
  dockActionEnabled: boolean;
  dockActionContainer: HTMLElement | null;
  registerDockActionContainer: (element: HTMLElement | null) => void;
}

const MobileHeaderContext = createContext<MobileHeaderContextValue | null>(null);

interface AppMobileHeaderProviderProps {
  active: boolean;
  children: ReactNode;
}

export default function AppMobileHeaderProvider({ active, children }: AppMobileHeaderProviderProps) {
  const theme = useTheme();
  const mobile = useMediaQuery(theme.breakpoints.down(DESKTOP_NAV_BREAKPOINT));
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const [dockContainer, setDockContainer] = useState<HTMLElement | null>(null);
  const value = useMemo(() => ({
    active,
    actionContainer: active && mobile ? container : null,
    registerActionContainer: setContainer,
    dockActionEnabled: active && mobile,
    dockActionContainer: active && mobile ? dockContainer : null,
    registerDockActionContainer: setDockContainer,
  }), [active, mobile, container, dockContainer]);

  return <MobileHeaderContext.Provider value={value}>{children}</MobileHeaderContext.Provider>;
}

export function useMobileHeader() {
  return useContext(MobileHeaderContext);
}
