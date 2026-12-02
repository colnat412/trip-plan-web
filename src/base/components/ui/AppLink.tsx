'use client';

import NextLink from 'next/link';
import type { ComponentProps } from 'react';
import { useAppNavigation } from '@/base/providers/AppNavigationProvider';

interface AppLinkProps extends ComponentProps<typeof NextLink> {}

/** Keep native link behavior while showing the destination's loading state immediately. */
const AppLink = ({ href, onNavigate, replace, scroll, ...props }: AppLinkProps) => {
  const { navigate } = useAppNavigation();
  return <NextLink {...props} href={href} replace={replace} scroll={scroll} onNavigate={(event) => {
    let cancelled = false;
    onNavigate?.({ preventDefault: () => { cancelled = true; event.preventDefault(); } });
    if (cancelled || !navigate || replace || typeof href !== 'string' || !/^\/(?!\/)/.test(href)) return;
    event.preventDefault();
    navigate(href, { scroll });
  }} />;
};

export default AppLink;
