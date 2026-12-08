'use client';

import { Stack, Typography } from '@mui/material';
import { ScheduleRounded, VerifiedUserOutlined } from '@mui/icons-material';
import { useTranslations } from 'next-intl';
import { AppButton, AppDialog } from '@/base/components/ui';
import AppBackButton from '@/base/components/ui/AppBackButton';
import { brandSurface } from '@/base/theme/surfaces';
import { formatDate } from '@/base/utils/date';
import { POLICY_IDS, POLICY_VERSION } from '../constants';
import PolicyDocument from './PolicyDocument';

interface Props {
  open: boolean;
  onClose: () => void;
  onAccept: () => void;
  onDecline: () => void;
}

export default function AuthPolicyDialog({ open, onClose, onAccept, onDecline }: Props) {
  const t = useTranslations('legal');
  return <AppDialog open={open} onClose={onClose} title={t('readerTitle')} maxWidth="sm"
    hideHeader mobileFullScreen contentScroll="children"
    paperSx={{
      height: { xs: '100dvh', sm: 'min(780px, calc(100dvh - 64px))' },
      bgcolor: 'background.paper',
      '& .MuiDialogContent-root': { p: 0 },
      '& .MuiDialogActions-root': { px: { xs: 2, sm: 3 }, py: 2, borderTop: 1, borderColor: 'divider', bgcolor: 'background.paper' },
    }}
    actions={<Stack direction="row" spacing={1.5} sx={{ width: '100%' }}>
      <AppButton intent="secondary" wrapLabel onClick={onDecline} sx={{ flex: 1, minHeight: 48 }}>{t('readerDecline')}</AppButton>
      <AppButton wrapLabel onClick={onAccept} sx={{ flex: 1, minHeight: 48 }}>{t('readerAccept')}</AppButton>
    </Stack>}>
    <Stack sx={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
      <Stack spacing={2} sx={theme => ({
        ...brandSurface(theme), px: { xs: 2, sm: 3 }, pt: 1, pb: 3, flexShrink: 0,
      })}>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
          <AppBackButton onClick={onClose} />
          <VerifiedUserOutlined aria-hidden sx={{ fontSize: 28 }} />
        </Stack>
        <Stack spacing={0.75}>
          <Typography component="p" sx={{ fontFamily: 'var(--font-display)', fontSize: { xs: 21, sm: 24 }, fontWeight: 700 }}>
            {t('title')}
          </Typography>
          <Typography sx={{ fontSize: 14, lineHeight: 1.6 }}>{t('readerIntro')}</Typography>
        </Stack>
      </Stack>
      <Stack spacing={3} tabIndex={0} role="region" aria-label={t('readerTitle')} sx={{
        flex: 1, minHeight: 0, overflowY: 'auto', overscrollBehaviorY: 'contain',
        px: { xs: 2, sm: 3 }, py: 3, bgcolor: 'background.paper',
      }}>
        <Stack spacing={1}>
          <Typography component="h2" sx={{ fontFamily: 'var(--font-display)', fontSize: { xs: 24, sm: 28 }, fontWeight: 700 }}>
            {t('readerTitle')}
          </Typography>
          <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', color: 'text.secondary' }}>
            <ScheduleRounded aria-hidden sx={{ fontSize: 16 }} />
            <Typography variant="caption">{t('readerUpdated', { date: formatDate(POLICY_VERSION) })}</Typography>
          </Stack>
        </Stack>
        {POLICY_IDS.map((id, index) => <Stack key={id} spacing={2} component="section">
          <Typography component="h3" sx={{ fontSize: 18, fontWeight: 700 }}>
            {index + 1}. {t(`documents.${id}.title`)}
          </Typography>
          <PolicyDocument policy={id} headingComponent="h4" />
        </Stack>)}
      </Stack>
    </Stack>
  </AppDialog>;
}
