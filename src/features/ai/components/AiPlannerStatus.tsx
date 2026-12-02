'use client';
import { Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { AppLoadingIndicator } from '@/base/components/ui';
interface AiPlannerStatusProps { destination: string; days: number }
const AiPlannerStatus = ({ destination, days }: AiPlannerStatusProps) => {
  const t = useTranslations('aiPlanner');
  return <Stack role="status" aria-live="polite" aria-atomic="true" spacing={1.5}
    sx={{ minHeight: 240, alignItems: 'center', justifyContent: 'center', py: 3, textAlign: 'center', minWidth: 0 }}>
    <AppLoadingIndicator aria-hidden="true" />
    <Typography sx={{ fontSize: 16, fontWeight: 600 }}>{t('pendingTitle')}</Typography>
    <Typography sx={{ fontSize: 13, color: 'text.secondary', overflowWrap: 'anywhere' }}>{t('pendingTrip', { destination, days })}</Typography>
    <Typography sx={{ fontSize: 12, color: 'text.secondary', maxWidth: 320 }}>{t('pendingHint')}</Typography>
  </Stack>;
};
export default AiPlannerStatus;
