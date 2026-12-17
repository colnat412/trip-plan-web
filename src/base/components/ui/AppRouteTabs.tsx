'use client';

import type { SxProps, Theme } from '@mui/material';
import type { ReactNode } from 'react';
import AppSegmentedControl from './AppSegmentedControl';

interface RouteTab {
  id: string;
  href: string;
  label: string;
  icon?: ReactNode;
  guideTarget?: string;
}

export interface AppRouteTabsProps {
  items: readonly RouteTab[];
  active: string;
  label: string;
  /** Kept for compatibility; all route tabs now share the capsule shape. */
  pill?: boolean;
  buttonSx?: SxProps<Theme>;
  surface?: 'glass' | 'transparent';
}

export default function AppRouteTabs({ items, active, label, buttonSx, surface = 'glass' }: AppRouteTabsProps) {
  return <AppSegmentedControl value={active} label={label} buttonSx={buttonSx} surface={surface} sx={{ maxWidth: { md: 640 } }}
    options={items.map(item => ({ value: item.id, href: item.href, label: item.label, icon: item.icon, guideTarget: item.guideTarget }))} />;
}
