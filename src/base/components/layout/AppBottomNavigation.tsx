'use client';

import Link from 'next/link';
import { Box, ButtonBase, Tooltip, Typography } from '@mui/material';
import { useAppNavigation } from '@/base/providers/AppNavigationProvider';
import { useTranslations } from 'next-intl';
import { isMobileNavigationActive, MOBILE_PRIMARY_NAVIGATION_ITEMS, DESKTOP_NAV_BREAKPOINT } from './navigation/config';
import { bottomNavigationGlass, bottomNavigationAction } from '@/base/theme/navigation-materials';
import AppCreateTripButton from './AppCreateTripButton';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import AppWorkspaceActionDockSlot from './AppWorkspaceActionDockSlot';

interface AppBottomNavigationProps { guest?: boolean }

const AppBottomNavigation = ({ guest = false }: AppBottomNavigationProps) => {
  const { pathname, navigate } = useAppNavigation();
  const t = useTranslations('navigation');
  const workspaceAction = ['/plan', '/expenses', '/settlement'].includes(pathname);
  const items = MOBILE_PRIMARY_NAVIGATION_ITEMS.filter(item => !guest || item.id !== 'profile');
  const activeIndex = items.findIndex(item => isMobileNavigationActive(pathname, item));
  return <Box component="nav" data-liquid-skip aria-label={t('main')} sx={(theme) => ({
    position: 'fixed', insetInline: 0, bottom: 0, zIndex: theme.zIndex.appBar,
    display: 'flex', justifyContent: 'center', pointerEvents: 'none',
    pb: 'calc(12px + env(safe-area-inset-bottom, 0px))', px: 'max(12px, env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px))',
    [theme.breakpoints.up(DESKTOP_NAV_BREAKPOINT)]: { display: 'none' },
  })}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, width: '100%', minWidth: 0, maxWidth: 400, pointerEvents: 'auto' }}>
      <Box sx={(theme) => ({ ...bottomNavigationGlass(theme),
        position: 'relative', isolation: 'isolate', display: 'flex', alignItems: 'stretch',
        flex: 1, minWidth: 0, height: 56, boxSizing: 'border-box', p: 0.5 })}>
        <Box aria-hidden="true" data-bottom-navigation-indicator sx={theme => ({
          position: 'absolute', left: 4, top: 4, bottom: 4, pointerEvents: 'none',
          width: `calc((100% - 8px) / ${items.length + 1} * 2)`,
          transform: `translateX(${Math.max(0, activeIndex) * 50}%)`, opacity: activeIndex >= 0 ? 1 : 0,
          borderRadius: 'var(--app-radius-pill)',
          backgroundColor: `color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).background.paper} 55%, transparent)`,
          boxShadow: `inset 0 1px 2px color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).common.white} 60%, transparent)`,
          ...theme.applyStyles('dark', {
            backgroundColor: (theme.vars?.palette ?? theme.palette).background.default,
            boxShadow: 'none',
          }),
          transition: 'transform 320ms cubic-bezier(0.2, 0, 0, 1), opacity 180ms ease',
          '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
          '@media (forced-colors: active)': { backgroundColor: 'Highlight', boxShadow: 'none' },
        })} />
        {items.map((item, index) => {
          const label = t(`mobile.${item.id === 'profile' ? 'settings' : item.id}`);
          const active = index === activeIndex;
          return <Tooltip key={item.id} title={label}><ButtonBase component={Link} href={item.href} disableRipple
            onNavigate={(event: Parameters<NonNullable<import('next/link').LinkProps['onNavigate']>>[0]) => { if (navigate) { event.preventDefault(); navigate(item.href); } }}
            data-guide={`nav-${item.id}`} aria-label={label} aria-current={active ? pathname === item.href ? 'page' : 'location' : undefined}
            sx={{ position: 'relative', zIndex: 1, flex: active ? '2 1 0' : '1 1 0', minWidth: 44, minHeight: 44,
              gap: active ? 0.5 : 0,
              borderRadius: 'var(--app-radius-pill)', cornerShape: 'round',
              color: active ? 'primary.main' : 'text.secondary',
              bgcolor: 'transparent',
              WebkitTapHighlightColor: 'transparent',
              '& > svg': { flexShrink: 0, fontSize: 24 },
              transition: 'flex-grow 320ms cubic-bezier(0.2, 0, 0, 1), gap 320ms cubic-bezier(0.2, 0, 0, 1), color 180ms ease',
              '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
              '&:hover': { bgcolor: 'action.hover' }, '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 },
              '@media (forced-colors: active)': { color: active ? 'HighlightText' : 'CanvasText' },
            }}>{item.id === 'profile' ? <SettingsOutlinedIcon /> : item.icon}
              <Typography component="span" aria-hidden={!active} noWrap sx={{
                maxWidth: active ? 104 : 0, minWidth: 0, overflow: 'hidden', opacity: active ? 1 : 0,
                fontSize: 12, fontWeight: 600, lineHeight: 1.4,
                transition: 'max-width 320ms cubic-bezier(0.2, 0, 0, 1), opacity 180ms ease',
                '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
              }}>{label}</Typography>
            </ButtonBase></Tooltip>;
        })}
      </Box>
      {!guest && <Box sx={theme => ({ display: 'flex', flexShrink: 0, ...bottomNavigationAction(theme) })}>
        {workspaceAction ? <AppWorkspaceActionDockSlot /> : <AppCreateTripButton />}
      </Box>}
    </Box>
  </Box>;
};
export default AppBottomNavigation;
