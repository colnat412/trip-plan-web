'use client';

import { createContext, useCallback, useContext, useMemo, useOptimistic, useTransition, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface NavigationOptions {
  scroll?: boolean;
}

interface NavigationState {
  pathname: string;
  isNavigating: boolean;
  navigate: (href: string, options?: NavigationOptions) => void;
}

const AppNavigationContext = createContext<NavigationState | null>(null);

interface AppNavigationProviderProps {
  children: ReactNode;
}

export default function AppNavigationProvider({ children }: AppNavigationProviderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [selectedPathname, selectPathname] = useOptimistic(pathname);
  const navigate = useCallback((href: string, options?: NavigationOptions) => {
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
