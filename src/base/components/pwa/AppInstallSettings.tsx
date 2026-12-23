'use client';

import { useState, useSyncExternalStore } from 'react';
import { Box, ButtonBase, Stack, Typography } from '@mui/material';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { useLocale, useTranslations } from 'next-intl';
import { AppDialog, AppEmptyState } from '@/base/components/ui';
import AppPreferenceRow from '@/base/components/preferences/AppPreferenceRow';
import { APP_VERSION } from '@/base/constants/brand';
import { getInstallState, getServerInstallState, subscribeToInstall } from '@/base/pwa/install-store';
import type { AppReleaseNote } from '@/base/utils/release-notes';
import AppInstallButton from './AppInstallButton';

const releases: AppReleaseNote[] = JSON.parse(process.env.NEXT_PUBLIC_APP_RELEASE_NOTES ?? '[]');

interface AppInstallSettingsProps {
  compact?: boolean;
  divider?: boolean;
}

const AppInstallSettings = ({ compact = false, divider = false }: AppInstallSettingsProps) => {
  const t = useTranslations('pwa');
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const { status } = useSyncExternalStore(subscribeToInstall, getInstallState, getServerInstallState);
  return <>
    <Box sx={{ borderTop: divider ? 1 : 0, borderColor: 'divider' }}>
      <ButtonBase onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open}
        sx={{ width: '100%', textAlign: 'left', borderRadius: 'var(--app-radius-small)',
          '&:hover': { bgcolor: 'action.hover' },
          '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 } }}>
        <AppPreferenceRow compact={compact} icon={<DownloadRoundedIcon />} label={t('install')}>
          <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', color: 'text.secondary' }}>
            <Typography component="span" sx={{ fontSize: 12 }}>{APP_VERSION}</Typography>
            <ChevronRightRoundedIcon sx={{ fontSize: 20 }} />
          </Stack>
        </AppPreferenceRow>
      </ButtonBase>
    </Box>
    <AppDialog open={open} onClose={() => setOpen(false)} title={t('install')} maxWidth="sm"
      actions={status === 'prompt' || status === 'ios' ? <AppInstallButton showLabel /> : undefined}>
      <Stack spacing={2} sx={{ minWidth: 0, overflowWrap: 'anywhere' }}>
        <Stack spacing={0.5}>
          <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{t('version', { version: APP_VERSION })}</Typography>
          {status === 'installed' && <Typography variant="body2" color="text.secondary">{t('installed')}</Typography>}
        </Stack>
        <Typography component="h2" sx={{ fontSize: 14, fontWeight: 600 }}>{t('releaseHistory')}</Typography>
        {releases.length === 0 ? <AppEmptyState title={t('noReleaseNotes')} /> : releases.map(release => (
          <Stack component="section" key={release.version} spacing={1}>
            <Stack direction="row" useFlexGap spacing={1} sx={{ alignItems: 'baseline', flexWrap: 'wrap' }}>
              <Typography component="h3" sx={{ fontSize: 14, fontWeight: 600 }}>{release.version}</Typography>
              {release.date && <Typography component="time" dateTime={release.date} sx={{ fontSize: 12, color: 'text.secondary' }}>
                {new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${release.date}T00:00:00Z`))}
              </Typography>}
            </Stack>
            <Box component="ul" sx={{ display: 'flex', flexDirection: 'column', gap: 0.75, m: 0, pl: 2.5 }}>
              {release.changes.map((change, index) => <Typography component="li" key={index}
                sx={{ fontSize: 13, color: 'text.secondary' }}>{change}</Typography>)}
            </Box>
          </Stack>
        ))}
      </Stack>
    </AppDialog>
  </>;
};

export default AppInstallSettings;
