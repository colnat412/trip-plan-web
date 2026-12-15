'use client';

import { selectedSurface, tonalSurface } from '@/base/theme/surfaces';

import Link from 'next/link';
import { ButtonBase, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import type { AppNavigationItem } from './navigation/config';
import AppProfileNavigationAvatar from './AppProfileNavigationAvatar';
import { interactionTransition } from '@/base/theme/interactions';
import { useAppNavigation } from '@/base/providers/AppNavigationProvider';

interface AppNavigationLinkProps {
  item: AppNavigationItem;
  active: boolean;
  expanded?: boolean;
  onNavigate?: () => void;
  href?: string;
  label?: string;
  nested?: boolean;
}

const AppNavigationLink = ({
  item,
  active,
  expanded = false,
  onNavigate,
  href = item.href,
  label,
  nested = false,
}: AppNavigationLinkProps) => {
  const t = useTranslations('navigation');
  const { navigate } = useAppNavigation();
  return (
    <ButtonBase
      component={Link}
      data-guide={`nav-${item.id}`}
      href={href}
      onClick={onNavigate}
      onNavigate={(event: Parameters<NonNullable<import('next/link').LinkProps['onNavigate']>>[0]) => { if (navigate) { event.preventDefault(); navigate(href); } }}
      aria-current={active ? 'page' : undefined}
      sx={(theme) => ({
        ...interactionTransition(theme, ['background-color', 'color']),
        display: 'flex',
        alignItems: 'center',
        justifyContent: expanded ? 'flex-start' : 'center',
        gap: 1,
        minHeight: 44,
        px: 1.5,
        ...(nested && { pl: 3.5 }),
        borderRadius: nested ? 'var(--app-radius-small)' : expanded ? 'var(--app-radius-control)' : 'var(--app-radius-pill)',
        width: expanded ? '100%' : 'auto',
        color: 'text.secondary',
        bgcolor: 'transparent',
        '@media (hover: hover) and (pointer: fine)': {
          '&:hover': {
            bgcolor: 'action.hover',
            color: 'text.primary',
          },
        },
        '&:active': { bgcolor: 'action.selected' },
        ...(active && (nested ? {
          ...selectedSurface(theme),
          ...tonalSurface(theme, 12),
          '--app-selected-icon-color': (theme.vars?.palette ?? theme.palette).primary.main,
          '&:hover': tonalSurface(theme, 18),
          '&:active': tonalSurface(theme, 22),
        } : selectedSurface(theme))),
        '&.Mui-focusVisible': {
          outline: '2px solid',
          outlineColor: 'primary.main',
          outlineOffset: 2,
        },
        '& .MuiSvgIcon-root': { fontSize: '20px', flexShrink: 0 },
      })}
    >
      {item.id === 'profile' ? <AppProfileNavigationAvatar active={active} /> : expanded && item.icon}
      <Typography
        component="span"
        sx={{
          fontSize: '14px',
          fontWeight: active ? 700 : 500,
          minWidth: 0,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {label ?? t(`items.${item.id}`)}
      </Typography>
    </ButtonBase>
  );
};
export default AppNavigationLink;
