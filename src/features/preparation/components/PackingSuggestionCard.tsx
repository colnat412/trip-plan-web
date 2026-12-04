'use client';
import { Stack, Typography } from '@mui/material';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { useLocale, useTranslations } from 'next-intl';
import { AppButton } from '@/base/components/ui';
import { useUserContext } from '@/features/user/context/UserContext';
import type { Trip } from '@/features/trip/types';
import type { PlanChecklist } from '@/features/plan/types';
import usePackingAutoAdd from '../hooks/usePackingAutoAdd';

interface PackingSuggestionContentProps {
  trip: Trip;
  language: string;
  checklists: PlanChecklist[];
  onSaved: () => void | Promise<unknown>;
  onBusyChange: (busy: boolean) => void;
  disabled: boolean;
}
const PackingSuggestionContent = ({ trip, language, checklists, onSaved, onBusyChange, disabled }: PackingSuggestionContentProps) => {
  const t = useTranslations('preparation');
  const packing = usePackingAutoAdd({ tripId: trip.id, language, checklists, disabled, onSaved, onBusyChange });
  const busy = disabled || packing.busy;
  return <Stack spacing={1} sx={{ minWidth: 0 }}>
      <AppButton intent="secondary" size="small" startIcon={<AutoAwesomeRoundedIcon />} loading={packing.busy} disabled={busy} onClick={() => void packing.generate()}>{t('generate')}</AppButton>
      {packing.error && <Typography role="alert" sx={{ fontSize: 12, color: 'error.main' }}>{t(packing.error === 'generate' ? 'aiError' : 'addError')}</Typography>}
      {packing.noNewItems && <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>{t('noNewItems')}</Typography>}
  </Stack>;
};

interface PackingSuggestionCardProps {
  trip: Trip;
  checklists: PlanChecklist[];
  onSaved: () => void | Promise<unknown>;
  onBusyChange: (busy: boolean) => void;
  disabled?: boolean;
}
const PackingSuggestionCard = ({ trip, checklists, onSaved, onBusyChange, disabled = false }: PackingSuggestionCardProps) => {
  const { user } = useUserContext();
  const language = useLocale() === 'en' ? 'en' : 'vi';
  if (!user?.id || !trip.destination || !['DRAFT', 'IN_PROGRESS'].includes(trip.status)) return null;
  return <PackingSuggestionContent key={`${user.id}:${trip.id}:${trip.destination}:${trip.startDate}:${trip.endDate}:${language}`}
    trip={trip} language={language} checklists={checklists} onSaved={onSaved} onBusyChange={onBusyChange} disabled={disabled} />;
};
export default PackingSuggestionCard;
