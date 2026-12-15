'use client';
import type { ReactNode } from 'react';
import { FORM_SPACING } from '@/base/theme/layout';
import { Box, Stack, Typography, InputAdornment } from '@mui/material';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import { useTranslations } from 'next-intl';
import { AppButton, AppFilterChip, AppNumberInput, AppTextArea, AppTextField } from '@/base/components/ui';
import AppLink from '@/base/components/ui/AppLink';
import type useAiPlannerForm from '../hooks/useAiPlannerForm';
import { AI_PLANNER_STYLES } from '../utils/planner-form';
import AiPlannerStatus from './AiPlannerStatus';
import { glassSurface } from '@/base/theme/surfaces';
interface AiPlannerFieldsProps {
  form: ReturnType<typeof useAiPlannerForm>;
  tripId: string | number;
  destination: string;
  days: number;
  currency: string;
  disabled?: boolean;
  layout?: 'stacked' | 'columns';
  tripSelector?: ReactNode;
  compact?: boolean;
}
const AiPlannerFields = ({ form, tripId, destination, days, currency, disabled = false, layout = 'stacked', tripSelector, compact = false }: AiPlannerFieldsProps) => {
  const t = useTranslations('aiPlanner');
  if (form.pending) return <AiPlannerStatus destination={destination} days={days} />;
  const peopleField = <AppTextField
    label={t('peopleLabel')}
    type="number"
    value={form.values.people ?? ''}
    fullWidth
    size="small"
    disabled={disabled}
    sx={compact ? { flex: '0 0 76px', width: 76, minWidth: 0 } : undefined}
    onChange={event => form.update({ people: event.target.value === '' ? undefined : Number(event.target.value) })}
    error={form.errors.people && form.attempted}
    helperText={form.errors.people && form.attempted ? t('invalidPeople') : undefined}
    slotProps={{ htmlInput: { min: 1, max: 2147483647, step: 1, inputMode: 'numeric' } }}
  />;
  return <Stack direction={{ xs: 'column', lg: layout === 'columns' ? 'row' : 'column' }} spacing={FORM_SPACING} useFlexGap sx={{ minWidth: 0, alignItems: 'stretch' }}>
    <Stack spacing={FORM_SPACING} sx={{ flex: '1 1 0', minWidth: 0 }}>
    {tripSelector}
    <Stack spacing={1}>
      <Stack direction="row" spacing={compact ? 1 : 1.5} useFlexGap sx={theme => ({
        alignItems: 'flex-start',
        // Locked trip context is ready at mount, with no later material pass.
        '& .MuiInputBase-root.Mui-disabled': {
          ...glassSurface(theme, 'navigation', { opacity: 86, blur: 10 }),
          border: 0, boxShadow: 'none',
          color: 'text.secondary',
          '& .MuiInputBase-input': { WebkitTextFillColor: (theme.vars?.palette ?? theme.palette).text.secondary },
        },
      })}>
        <AppTextField
          data-liquid-skip
          label={t('lockedDestinationLabel')}
          value={destination}
          disabled
          fullWidth
          size="small"
          sx={{ flex: 1, minWidth: 0 }}
          slotProps={{ input: { startAdornment: <InputAdornment position="start"><PlaceOutlinedIcon sx={{ fontSize: 18 }} /></InputAdornment> } }}
        />
        <AppTextField
          data-liquid-skip
          label={t('daysLabel')}
          value={days}
          disabled
          size="small"
          sx={{ flex: compact ? '0 0 76px' : '0 0 96px', width: compact ? 76 : 96, minWidth: 0 }}
          slotProps={{ input: { startAdornment: <InputAdornment position="start"><CalendarMonthOutlinedIcon sx={{ fontSize: 18 }} /></InputAdornment> } }}
        />
        {compact && peopleField}
      </Stack>
      {form.errors.destination && <Typography role="alert" sx={{ fontSize: 12, color: 'error.main' }}>{t('missingDestination')}</Typography>}
      {form.errors.days && <Typography role="alert" sx={{ fontSize: 12, color: 'error.main' }}>{t('invalidDays')}</Typography>}
    </Stack>
    {!compact && peopleField}
    <AppNumberInput emphasis="primary" size={compact ? 'small' : 'medium'} placeholder="0" label={t('budgetLabel')} value={form.values.budget} currencySuffix={currency} disabled={disabled}
      onValueChange={budget => form.update({ budget })} error={form.errors.budget && form.attempted}
      helperText={form.errors.budget && form.attempted ? t('invalidBudget') : t('budgetHelp')} fullWidth />
    </Stack>
    <Stack spacing={FORM_SPACING} sx={{ flex: '1 1 0', minWidth: 0 }}>
    <Stack spacing={1}>
      <Typography sx={{ fontSize: 13, fontWeight: 600 }}>{t('styleLabel')}</Typography>
      <Box role="group" aria-label={t('styleLabel')} sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {AI_PLANNER_STYLES.map(style => <AppFilterChip key={style} label={t(`styles.${style}`)} selected={form.values.styles.includes(style)}
          disabled={disabled} onClick={() => form.toggleStyle(style)} />)}
      </Box>
    </Stack>
    <AppTextArea label={t('notesLabel')} placeholder={t('notesPlaceholder')} value={form.values.preferences} disabled={disabled}
      onChange={event => form.update({ preferences: event.target.value })} minRows={2} maxRows={4} size="small"
      error={form.errors.preferences} helperText={form.errors.preferences ? t('invalidPreferences') : undefined}
      slotProps={{ htmlInput: { maxLength: 1000 } }} />
    {form.failed && <Stack role="alert" spacing={0.5}>
      <Typography sx={{ fontSize: 13, color: 'error.main' }}>{t('generationError')}</Typography>
      <AppButton component={AppLink} href={`/plan?tripId=${encodeURIComponent(String(tripId))}`} intent="text" size="small" sx={{ alignSelf: 'flex-start' }}>{t('viewPlanBtn')}</AppButton>
    </Stack>}
    </Stack>
  </Stack>;
};
export default AiPlannerFields;
