'use client';

import { useContext, useLayoutEffect } from 'react';
import { AppStartupContext } from '@/base/components/layout/AppStartupHost';

/** Share the first-load screen across authentication, route and data boundaries. */
export default function useStartupLoading(loading: boolean) {
  const context = useContext(AppStartupContext);
  const complete = context?.complete ?? true;
  const registerLoading = context?.registerLoading;
  useLayoutEffect(() => {
    if (loading && !complete) return registerLoading?.();
  }, [loading, complete, registerLoading]);
  return !complete;
}
