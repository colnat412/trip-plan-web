'use client';

import React, { useId, useState } from 'react';
import { useTranslations } from 'next-intl';

import { AppButton, AppDialog } from '@/base/components/ui';
import RecordSettlementForm from './RecordSettlementForm';
import { financeFormPaperSx } from '@/base/theme/finance-form';
import type { CreateSettlementRequest, Settlement } from '../types';

export interface RecordSettlementDialogProps {
  open: boolean;
  onClose: () => void;
  members: { userId: string; name: string; avatarUrl?: string | null }[];
  settlements?: Settlement[];
  initialData?: Partial<CreateSettlementRequest>;
  currency: string;
  fixedPayerId?: string;
  isLoading: boolean;
  onSubmit: (data: CreateSettlementRequest) => void;
}

const RecordSettlementDialog = ({
  open,
  onClose,
  members,
  settlements = [],
  initialData,
  currency,
  fixedPayerId,
  isLoading,
  onSubmit,
}: RecordSettlementDialogProps) => {
  const t = useTranslations('settlement');
  const formId = useId();
  const [isFormValid, setFormValid] = useState(false);

  return (
    <AppDialog
      protectChanges
      mobilePresentation="sheet"
      showSheetHandle
      headerNavigation="close"
      titleAlign="left"
      showCancelAction
      open={open}
      closeDisabled={isLoading}
      onClose={onClose}
      title={t('dialog.title')}
      maxWidth="sm"
      paperSx={financeFormPaperSx}
      actions={
        <>
          <AppButton data-dialog-action="cancel" intent="text" onClick={onClose} disabled={isLoading} sx={{ minHeight: 44 }}>
            {t('dialog.cancelBtn')}
          </AppButton>
          <AppButton data-dialog-action="primary" type="submit" form={formId} intent="primary" loading={isLoading} disabled={!isFormValid} sx={{ minHeight: 40 }}>
            {t('dialog.submitBtn')}
          </AppButton>
        </>
      }
    >
      <RecordSettlementForm
        members={members}
        settlements={settlements}
        fixedPayerId={fixedPayerId}
        initialData={initialData}
        currency={currency}
        isLoading={isLoading}
        onSubmit={onSubmit}
        formId={formId}
        onValidityChange={setFormValid}
      />
    </AppDialog>
  );
};

export default RecordSettlementDialog;
