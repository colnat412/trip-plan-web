'use client';

import { Box, List, ListItem, Stack, Typography } from '@mui/material';
import RouteOutlinedIcon from '@mui/icons-material/RouteOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import PeopleOutlineRoundedIcon from '@mui/icons-material/PeopleOutlineRounded';
import CollectionsBookmarkOutlinedIcon from '@mui/icons-material/CollectionsBookmarkOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import { useTranslations } from 'next-intl';
import { AppDialog, AppSectionHeader } from '@/base/components/ui';

interface AboutDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function AboutDialog({ open, onClose }: AboutDialogProps) {
  const t = useTranslations('about');
  const features = [
    { key: 'itinerary', icon: <RouteOutlinedIcon /> },
    { key: 'budget', icon: <AccountBalanceWalletOutlinedIcon /> },
    { key: 'settlement', icon: <PaymentsOutlinedIcon /> },
    { key: 'collaboration', icon: <PeopleOutlineRoundedIcon /> },
    { key: 'templates', icon: <CollectionsBookmarkOutlinedIcon /> },
    { key: 'sharing', icon: <ShareOutlinedIcon /> },
  ] as const;

  return (
    <AppDialog open={open} onClose={onClose} title={t('title')} maxWidth="sm">
      <Stack spacing={2} sx={{ minWidth: 0, overflowWrap: 'anywhere' }}>
        <Stack component="section" aria-label={t('whyTitle')} spacing={0.75}>
          <AppSectionHeader title={t('whyTitle')} />
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
            {t('whyPurpose')}
          </Typography>
        </Stack>
        <Stack component="section" aria-label={t('featuresTitle')} spacing={1.5}>
          <AppSectionHeader title={t('featuresTitle')} />
          <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {features.map(({ key, icon }) => (
              <ListItem key={key} disableGutters disablePadding sx={{ alignItems: 'center', gap: 1.5 }}>
                <Box aria-hidden="true" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: 36, height: 36, flexShrink: 0, bgcolor: 'color-mix(in srgb, currentColor 8%, transparent)', borderRadius: 'var(--app-radius-control)',
                  color: 'primary.main', '& .MuiSvgIcon-root': { fontSize: 20 } }}>
                  {icon}
                </Box>
                <Stack spacing={0.25} sx={{ minWidth: 0 }}>
                  <Typography component="h3" sx={{ fontSize: 14, fontWeight: 700, lineHeight: '20px' }}>
                    {t(`features.${key}.title`)}
                  </Typography>
                  <Typography color="text.secondary" sx={{ fontSize: 13, lineHeight: '19px' }}>
                    {t(`features.${key}.description`)}
                  </Typography>
                </Stack>
              </ListItem>
            ))}
          </List>
        </Stack>
      </Stack>
    </AppDialog>
  );
}
