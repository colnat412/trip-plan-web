'use client';

import React from 'react';
import HandshakeRoundedIcon from '@mui/icons-material/HandshakeRounded';
import { useTranslations } from 'next-intl';

import { AppDialog } from '@/base/components/ui';
import RecordSettlementForm from './RecordSettlementForm';
import type { CreateSettlementRequest, Settlement } from '../types';

export interface RecordSettlementDialogProps {
  open: boolean;
  onClose: () => void;
  members: { userId: string; name: string }[];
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

  return (
    <AppDialog
      protectChanges
      mobilePresentation="sheet"
      showSheetHandle
      open={open}
      closeDisabled={isLoading}
      onClose={onClose}
      title={t('dialog.title')}
      icon={<HandshakeRoundedIcon sx={{ fontSize: '22px' }} />}
      maxWidth="sm"
      paperSx={(theme) => ({
        [theme.breakpoints.down('sm')]: {
          '& .MuiDialogTitle-root': { minHeight: 48, py: 1 },
          '& .MuiDialogTitle-root + .MuiDialogContent-root': { pt: 1.5 },
        },
      })}
    >
      <RecordSettlementForm
        members={members}
        settlements={settlements}
        fixedPayerId={fixedPayerId}
        initialData={initialData}
        currency={currency}
        isLoading={isLoading}
        onSubmit={onSubmit}
        onCancel={onClose}
      />
    </AppDialog>
  );
};

export default RecordSettlementDialog;
