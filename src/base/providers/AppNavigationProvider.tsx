'use client';

import { createContext, useCallback, useContext, useMemo, useOptimistic, useTransition, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface NavigationState {
  pathname: string;
  isNavigating: boolean;
  navigate: (href: string, options?: { scroll?: boolean }) => void;
}

const AppNavigationContext = createContext<NavigationState | null>(null);

export default function AppNavigationProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [selectedPathname, selectPathname] = useOptimistic(pathname);
  const navigate = useCallback((href: string, options?: { scroll?: boolean }) => {
    startTransition(() => {
      // Optimistic selection lasts only for this router transition, including cancellation.
      selectPathname(href.split(/[?#]/, 1)[0]);
      router.push(href, options);
    });
  }, [router, selectPathname]);
  const value = useMemo(() => ({
    pathname: selectedPathname,
    isNavigating: isPending && selectedPathname !== pathname,
    navigate,
  }), [selectedPathname, pathname, isPending, navigate]);

  return <AppNavigationContext.Provider value={value}>{children}</AppNavigationContext.Provider>;
}

export function useAppNavigation() {
  const pathname = usePathname();
  const context = useContext(AppNavigationContext);
  return context ?? { pathname, isNavigating: false, navigate: undefined };
}
