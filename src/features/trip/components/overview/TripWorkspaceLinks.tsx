'use client';

import Link from '@/base/components/ui/AppLink';
import { ButtonBase, Stack, Typography } from '@mui/material';
import { TRIP_WORKSPACE_ITEMS } from '@/base/components/layout/navigation/trip-workspace';
import { useTranslations } from 'next-intl';

interface TripWorkspaceLinksProps { tripId: string | number }

export default function TripWorkspaceLinks({ tripId }: TripWorkspaceLinksProps) {
  const t = useTranslations('tripWorkspace');
  return <Stack component="nav" aria-label={t('navigation')} direction="row" spacing={1} useFlexGap sx={{ minWidth: 0 }}>
    {TRIP_WORKSPACE_ITEMS.map(item => <ButtonBase key={item.href} component={Link} href={`${item.href}?tripId=${encodeURIComponent(String(tripId))}`} disableRipple sx={{
      flex: 1, minWidth: 0, minHeight: { xs: 56, sm: 48 }, py: 1, px: 1, gap: 0.75,
      display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, color: 'primary.main',
      borderRadius: 'var(--app-radius-control)', border: 1, borderColor: 'divider', bgcolor: 'background.paper',
      '& .MuiSvgIcon-root': { fontSize: 20, flexShrink: 0 },
      '@media (hover: hover) and (pointer: fine)': { '&:hover': { bgcolor: 'action.hover' } },
      '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 },
    }}>
      {item.icon}
      <Typography component="span" sx={{ fontSize: 14, fontWeight: 600, textAlign: 'center' }}>{t(item.labelKey)}</Typography>
    </ButtonBase>)}
  </Stack>;
}
