'use client';

import { useId } from 'react';
import { Box, Stack } from '@mui/material';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { useTranslations } from 'next-intl';
import { AppButton, AppDialog } from '@/base/components/ui';
import AiPlannerFields from '@/features/ai/components/AiPlannerFields';
import useAiPlannerForm from '@/features/ai/hooks/useAiPlannerForm';

interface AiPlannerDialogProps {
  open: boolean;
  onClose: () => void;
  tripId: string | number;
  initialDestination?: string;
  initialDays?: number;
  initialPeople?: number;
  currency?: string;
  onSuccess?: () => void;
  onError?: (message: string) => void;
}
const AiPlannerDialogContent = ({ open, onClose, tripId, initialDestination = '', initialDays = 3,
  initialPeople = 2, currency = 'VND', onSuccess }: AiPlannerDialogProps) => {
  const t = useTranslations('aiPlanner');
  const tDialog = useTranslations('plan.dialog');
  const formId = useId();
  const form = useAiPlannerForm({ tripId, destination: initialDestination, days: initialDays, initialPeople, currency });
  const handleClose = () => {
    if (form.pending) return;
    form.reset();
    onClose();
  };
  return <AppDialog mobilePresentation="sheet" surface="glass" showSheetHandle titleAlign="left" headerNavigation="close"
    protectChanges hasUnsavedChanges={form.dirty}
    open={open} closeDisabled={form.pending} onClose={handleClose} title={t('title')}
    icon={<AutoAwesomeRoundedIcon />} maxWidth="sm"
    paperSx={{
      '& .MuiButton-root[data-dialog-action]': { width: '100%', flex: '0 0 auto', minWidth: 0 },
      '& .MuiButton-root[data-dialog-action="primary"]': { width: '100%', flex: '0 0 auto' },
    }}
    actions={<Stack direction="column" spacing={1} useFlexGap sx={{ width: '100%', alignItems: 'stretch' }}>
      <AppButton data-dialog-action="primary" intent="primary" type="submit" form={formId}
        disabled={form.pending || form.errors.destination || form.errors.days}
        startIcon={form.pending ? undefined : <AutoAwesomeRoundedIcon />}>
        {t(form.pending ? 'pendingCta' : 'generateCta')}
      </AppButton>
      <AppButton data-dialog-action="cancel" intent="secondary" onClick={handleClose} disabled={form.pending}>{tDialog('cancelBtn')}</AppButton>
    </Stack>}>
    <Box component="form" id={formId} noValidate sx={{ pt: 1 }} onSubmit={async event => {
      event.preventDefault();
      if (await form.submit()) { onSuccess?.(); onClose(); }
    }}>
      <AiPlannerFields compact form={form} tripId={tripId} destination={initialDestination} days={initialDays} currency={currency} />
    </Box>
  </AppDialog>;
};
const AiPlannerDialog = (props: AiPlannerDialogProps) => <AiPlannerDialogContent
  key={JSON.stringify([props.open, props.tripId, props.initialDestination, props.initialDays, props.initialPeople, props.currency])} {...props} />;
export default AiPlannerDialog;
