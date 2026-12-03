'use client';

import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Box } from '@mui/material';
import AppStartupScreen from '../ui/AppStartupScreen';

export const AppStartupContext = createContext<{
  complete: boolean;
  registerLoading: () => () => void;
} | null>(null);

interface AppStartupHostProps { children: ReactNode }

const AppStartupHost = ({ children }: AppStartupHostProps) => {
  const [complete, setComplete] = useState(false);
  const [pending, setPending] = useState<Set<symbol>>(() => new Set());
  const registerLoading = useCallback(() => {
    const token = Symbol();
    setPending(previous => new Set(previous).add(token));
    return () => setPending(previous => {
      const next = new Set(previous);
      next.delete(token);
      return next;
    });
  }, []);

  useEffect(() => {
    if (complete || pending.size) return;
    // Let layout effects register the next boundary at auth/route/data handoffs.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setComplete(true));
    });
    return () => cancelAnimationFrame(frame);
  }, [complete, pending]);

  const value = useMemo(() => ({ complete, registerLoading }), [complete, registerLoading]);
  return <AppStartupContext.Provider value={value}>
    <Box inert={!complete} aria-hidden={!complete || undefined} sx={{ display: 'contents' }}>{children}</Box>
    {!complete && <AppStartupScreen />}
  </AppStartupContext.Provider>;
};

export default AppStartupHost;
