import type { ReactNode } from 'react';
import { isProfilePath } from '@/base/utils/navigation';
import { DEFAULT_SIDEBAR_MENU } from '../sidebar/config';

// Laptop-sized screens use the desktop sidebar; tablets retain the mobile dock.
export const DESKTOP_NAV_BREAKPOINT = 1200;

const NAVIGATION_IDS = [
  'overview',
  'trips',
  'templates',
  'plan',
  'expenses',
  'settlement',
  'notes',
  'ai',
  'profile',
] as const;
type NavigationId = (typeof NAVIGATION_IDS)[number];

const MAX_MOBILE_NAVIGATION_ACTIONS = 5;



export const APP_NAVIGATION_ITEMS: AppNavigationItem[] =
  NAVIGATION_IDS.filter(id => id === 'overview' || id === 'trips' || id === 'templates' || id === 'profile').flatMap((id) => {
    const item = DEFAULT_SIDEBAR_MENU.find((item) => item.id === id);
    return item ? [{ id, href: item.href, icon: item.icon }] : [];
  });

const directNavigationCount =
  APP_NAVIGATION_ITEMS.length <= MAX_MOBILE_NAVIGATION_ACTIONS
    ? APP_NAVIGATION_ITEMS.length
    : MAX_MOBILE_NAVIGATION_ACTIONS - 1;

export const PRIMARY_NAVIGATION_ITEMS = APP_NAVIGATION_ITEMS.slice(
  0,
  directNavigationCount,
);
export const MORE_NAVIGATION_ITEMS = APP_NAVIGATION_ITEMS.slice(
  directNavigationCount,
);

const MOBILE_NAVIGATION_IDS: readonly NavigationId[] = [
  'overview', 'trips', 'plan', 'expenses', 'templates', 'ai', 'profile',
];

export const MOBILE_PRIMARY_NAVIGATION_ITEMS = [...PRIMARY_NAVIGATION_ITEMS].sort(
  (left, right) => MOBILE_NAVIGATION_IDS.indexOf(left.id) - MOBILE_NAVIGATION_IDS.indexOf(right.id),
);

// Main destinations own their related routes, including Profile collections.
export interface AppNavigationItem {
  id: NavigationId;
  href: string;
  icon: ReactNode;
}

export const isAppNavigationActive = (pathname: string, item: AppNavigationItem): boolean =>
  pathname === item.href || pathname.startsWith(`${item.href}/`) ||
  (item.id === 'overview' && pathname === '/') ||
  (item.id === 'templates' && (pathname === '/templates' || pathname.startsWith('/templates/'))) ||
  (item.id === 'profile' && isProfilePath(pathname));

export const isMobileNavigationActive = (pathname: string, item: AppNavigationItem): boolean =>
  isAppNavigationActive(pathname, item) ||
  (item.id === 'trips' && ['/plan', '/expenses', '/settlement', '/notes', '/export/plan'].some(
    route => pathname === route || pathname.startsWith(`${route}/`),
  ));
