'use client';

import Link from 'next/link';
import { Box, ButtonBase, Tooltip } from '@mui/material';
import { useAppNavigation } from '@/base/providers/AppNavigationProvider';
import { useTranslations } from 'next-intl';
import { isAppNavigationActive, MOBILE_PRIMARY_NAVIGATION_ITEMS, DESKTOP_NAV_BREAKPOINT } from './navigation/config';
import { navigationGlassSurface, bottomNavigationAction } from '@/base/theme/navigation-materials';
import AppCreateTripButton from './AppCreateTripButton';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import AppWorkspaceActionDockSlot from './AppWorkspaceActionDockSlot';

interface AppBottomNavigationProps { guest?: boolean }

const AppBottomNavigation = ({ guest = false }: AppBottomNavigationProps) => {
  const { pathname, navigate } = useAppNavigation();
  const t = useTranslations('navigation');
  const workspaceAction = ['/plan', '/expenses', '/settlement'].includes(pathname);
  const items = MOBILE_PRIMARY_NAVIGATION_ITEMS.filter(item => !guest || item.id !== 'profile');
  return <Box component="nav" data-liquid-skip aria-label={t('main')} sx={(theme) => ({
    position: 'fixed', insetInline: 0, bottom: 0, zIndex: theme.zIndex.appBar,
    display: 'flex', justifyContent: 'center', pointerEvents: 'none',
    pb: 'calc(12px + env(safe-area-inset-bottom, 0px))', px: 'max(12px, env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px))',
    [theme.breakpoints.up(DESKTOP_NAV_BREAKPOINT)]: { display: 'none' },
  })}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, width: '100%', minWidth: 0, maxWidth: 400, pointerEvents: 'auto' }}>
      <Box sx={(theme) => ({ ...navigationGlassSurface(theme),
        display: 'flex', alignItems: 'stretch',
        flex: 1, minWidth: 0, height: 56, boxSizing: 'border-box', p: 0.5 })}>
        {items.map(item => {
          const label = t(`mobile.${item.id === 'profile' ? 'settings' : item.id}`);
          const active = isAppNavigationActive(pathname, item);
          return <Tooltip key={item.id} title={label}><ButtonBase component={Link} href={item.href} disableRipple
            onNavigate={(event: Parameters<NonNullable<import('next/link').LinkProps['onNavigate']>>[0]) => { if (navigate) { event.preventDefault(); navigate(item.href); } }}
            data-guide={`nav-${item.id}`} aria-label={label} aria-current={active ? 'page' : undefined}
            sx={(theme) => ({ flex: '1 1 0', minWidth: 44, minHeight: 44,
              borderRadius: 'var(--app-radius-pill)', cornerShape: 'round',
              color: active ? 'primary.main' : 'text.secondary',
              bgcolor: active ? `color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).background.paper} 55%, transparent)` : 'transparent',
              boxShadow: active ? `inset 0 1px 2px color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).common.white} 60%, transparent)` : 'none',
              WebkitTapHighlightColor: 'transparent',
              '& > svg': { flexShrink: 0, fontSize: 24 },
              transition: 'color 180ms ease, background-color 180ms ease',
              '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
              '&:hover': { bgcolor: 'action.hover' }, '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 },
              '@media (forced-colors: active)': { bgcolor: active ? 'Highlight' : 'Canvas', color: active ? 'HighlightText' : 'CanvasText' },
            })}>{item.id === 'profile' ? <SettingsOutlinedIcon /> : item.icon}</ButtonBase></Tooltip>;
        })}
      </Box>
      {!guest && <Box sx={theme => ({ display: 'flex', flexShrink: 0, ...bottomNavigationAction(theme) })}>
        {workspaceAction ? <AppWorkspaceActionDockSlot /> : <AppCreateTripButton />}
      </Box>}
    </Box>
  </Box>;
};
export default AppBottomNavigation;
