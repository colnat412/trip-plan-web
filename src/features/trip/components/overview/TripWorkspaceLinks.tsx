'use client';

import Link from '@/base/components/ui/AppLink';
import { ButtonBase, Stack, Typography } from '@mui/material';
import { TRIP_WORKSPACE_ITEMS } from '@/base/components/layout/navigation/trip-workspace';
import { useTranslations } from 'next-intl';

interface TripWorkspaceLinksProps { tripId: string | number }

export default function TripWorkspaceLinks({ tripId }: TripWorkspaceLinksProps) {
  const t = useTranslations('tripWorkspace');
  return <Stack component="nav" aria-label={t('navigation')} direction="row" spacing={1} useFlexGap sx={{ minWidth: 0 }}>
    {TRIP_WORKSPACE_ITEMS.map(item => <ButtonBase key={item.href} component={Link} href={`${item.href}?tripId=${encodeURIComponent(String(tripId))}`} disableRipple sx={theme => ({
      flex: 1, minWidth: 0, minHeight: { xs: 56, sm: 48 }, py: 1, px: 1, gap: 0.75,
      display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, color: 'text.secondary',
      borderRadius: 'var(--app-radius-control)', border: 1,
      borderColor: `color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).common.white} 40%, transparent)`,
      bgcolor: `color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).background.paper} 42%, transparent)`,
      WebkitTapHighlightColor: 'transparent',
      '& .MuiSvgIcon-root': { fontSize: 20, flexShrink: 0 },
      '@media (hover: hover) and (pointer: fine)': { '&:hover': { bgcolor: 'action.hover', color: 'text.primary' } },
      '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 },
      '@media (prefers-reduced-transparency: reduce), (prefers-contrast: more)': { bgcolor: 'background.paper', borderColor: 'divider' },
      '@media (forced-colors: active)': { bgcolor: 'Canvas', color: 'LinkText', borderColor: 'ButtonText' },
    })}>
      {item.icon}
      <Typography component="span" sx={{ fontSize: 14, fontWeight: 600, textAlign: 'center' }}>{t(item.labelKey)}</Typography>
    </ButtonBase>)}
  </Stack>;
}
