'use client';
import { useRef, useState } from 'react';
import { Stack, Typography } from '@mui/material';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { useLocale, useTranslations } from 'next-intl';
import { AppButton, AppCard, AppCheckbox, AppSectionHeader } from '@/base/components/ui';
import { formatDateRange } from '@/base/utils';
import { useUserContext } from '@/features/user/context/UserContext';
import type { Trip } from '@/features/trip/types';
import type { CreateChecklistPayload, PlanChecklist } from '@/features/plan/types';
import { usePackingSuggestions } from '../hooks/usePreparation';
import { useSuggestionVisibility } from '../hooks/useSuggestionVisibility';

interface PackingSuggestionContentProps {
  trip: Trip;
  userId: string;
  language: string;
  checklists: PlanChecklist[];
  onAdd: (payload: CreateChecklistPayload) => void | Promise<unknown>;
  disabled: boolean;
}
const PackingSuggestionContent = ({ trip, userId, language, checklists, onAdd, disabled }: PackingSuggestionContentProps) => {
  const t = useTranslations('preparation');
  const visibility = useSuggestionVisibility(userId, trip.id);
  const ai = usePackingSuggestions(trip.id, language);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [added, setAdded] = useState<Set<string>>(new Set());
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState(false);
  const inFlight = useRef(false);
  const data = ai.data?.data;
  const existing = new Set([...added, ...checklists.map(item => item.title.trim().toLocaleLowerCase())]);
  const busy = adding || disabled || ai.isPending;
  if (!visibility.ready) return null;
  if (visibility.hidden) return <AppButton intent="text" size="small" onClick={() => visibility.setHidden(false)}>{t('showAi')}</AppButton>;
  const addSelected = async () => {
    if (inFlight.current || busy || !data) return;
    inFlight.current = true;
    setAdding(true); setAddError(false);
    try {
      for (const index of selected) {
        const item = data.items[index];
        if (!item || existing.has(item.title.trim().toLocaleLowerCase())) continue;
        await onAdd({ title: item.title, category: item.category });
        setAdded(previous => new Set(previous).add(item.title.trim().toLocaleLowerCase()));
        setSelected(previous => { const next = new Set(previous); next.delete(index); return next; });
      }
    } catch { setAddError(true); }
    finally { inFlight.current = false; setAdding(false); }
  };
  return <AppCard variant="outlined" sx={{ p: 2, bgcolor: 'background.paper' }}>
    <Stack spacing={1.5}>
      <AppSectionHeader title={t('aiTitle')} actions={<AppButton intent="text" size="small" disabled={busy} onClick={() => visibility.setHidden(true)}>{t('hide')}</AppButton>} />
      <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>{t('aiContext', { destination: trip.destination })}</Typography>
      {data?.weather && <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>{t('forecast', {
        dates: formatDateRange(data.weather.startDate, data.weather.endDate), temperature: Math.round(data.weather.temperatureC),
      })}</Typography>}
      {!data && <AppButton intent="secondary" size="small" startIcon={<AutoAwesomeRoundedIcon />} loading={ai.isPending} disabled={busy} onClick={() => ai.mutate({})}>{t('generate')}</AppButton>}
      {ai.error && <Typography role="alert" sx={{ fontSize: 13, color: 'error.main' }}>{t('aiError')}</Typography>}
      {data?.items.map((item, index) => {
        const exists = existing.has(item.title.trim().toLocaleLowerCase());
        return <AppCheckbox key={`${item.category}:${item.title}`} label={exists ? t('alreadyAdded', { title: item.title }) : item.title}
          checked={exists || selected.has(index)} disabled={busy || exists}
          onChange={(checked) => setSelected(previous => { const next = new Set(previous); if (checked) next.add(index); else next.delete(index); return next; })} />;
      })}
      {data?.items.length === 0 && <Typography sx={{ fontSize: 13 }}>{t('noNewItems')}</Typography>}
      {Boolean(data?.items.length) && <AppButton intent="primary" size="small" loading={adding} disabled={busy || selected.size === 0} onClick={() => void addSelected()}>{t('addSelected')}</AppButton>}
      {addError && <Typography role="alert" sx={{ fontSize: 13, color: 'error.main' }}>{t('addError')}</Typography>}
    </Stack>
  </AppCard>;
};

interface PackingSuggestionCardProps {
  trip: Trip;
  checklists: PlanChecklist[];
  onAdd: (payload: CreateChecklistPayload) => void | Promise<unknown>;
  disabled?: boolean;
}
const PackingSuggestionCard = ({ trip, checklists, onAdd, disabled = false }: PackingSuggestionCardProps) => {
  const { user } = useUserContext();
  const language = useLocale() === 'en' ? 'en' : 'vi';
  if (!user?.id || !trip.destination || !['DRAFT', 'IN_PROGRESS'].includes(trip.status)) return null;
  return <PackingSuggestionContent key={`${user.id}:${trip.id}:${trip.destination}:${trip.startDate}:${trip.endDate}:${language}`}
    trip={trip} userId={String(user.id)} language={language} checklists={checklists} onAdd={onAdd} disabled={disabled} />;
};
export default PackingSuggestionCard;
