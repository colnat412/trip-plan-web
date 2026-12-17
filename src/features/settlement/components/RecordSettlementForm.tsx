'use client';

import { financeFormSx } from '@/base/theme/finance-form';
import { compactDropdownMenuProps } from '@/base/theme/dropdown-select';
import { hasPendingPayment } from '../utils/pending-payments';

import useDialogDraft from '@/base/hooks/use-dialog-draft';

import React, { useEffect, useState } from 'react';
import { Alert, Avatar, Box, Stack } from '@mui/material';
import AccountBalanceRoundedIcon from '@mui/icons-material/AccountBalanceRounded';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';
import MoreHorizRoundedIcon from '@mui/icons-material/MoreHorizRounded';
import { useTranslations } from 'next-intl';

import {
  AppDatePicker,
  AppNumberInput,
  AppSelect,
  AppTextField,
} from '@/base/components/ui';
import type { CreateSettlementRequest, PaymentMethod, Settlement } from '../types';
import { useUserContext } from '@/features/user/context/UserContext';
import { getZonedDateTime } from '@/base/utils';

export interface RecordSettlementFormProps {
  members: { userId: string; name: string; avatarUrl?: string | null }[];
  settlements?: Settlement[];
  initialData?: Partial<CreateSettlementRequest>;
  currency: string;
  fixedPayerId?: string;
  isLoading: boolean;
  onSubmit: (data: CreateSettlementRequest) => void;
  formId: string;
  onValidityChange?: (valid: boolean) => void;
}

const RecordSettlementForm = ({
  members,
  settlements = [],
  initialData,
  currency,
  fixedPayerId,
  isLoading,
  onSubmit,
  formId,
  onValidityChange,
}: RecordSettlementFormProps) => {
  const t = useTranslations('settlement');
  const { user } = useUserContext();
  const tDialog = useTranslations('settlement.dialog');

  const [payerId, setPayerId] = useState(
    fixedPayerId || initialData?.payerId || (members[0]?.userId ?? ''),
  );
  const [payeeId, setPayeeId] = useState(
    initialData?.payeeId || (members.length > 1 ? members[1]?.userId : ''),
  );
  const [amount, setAmount] = useState<number | undefined>(initialData?.amount);
  const [createdDateTime] = useState(() => getZonedDateTime(new Date()));
  const [settledAt, setSettledAt] = useState(
    initialData?.settledAt || `${createdDateTime.date}T${createdDateTime.time}:00`,
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    initialData?.paymentMethod || 'BANK_TRANSFER',
  );
  const [note, setNote] = useState(initialData?.note || '');
  const [error, setError] = useState<string | null>(null);

  const pendingPayment = hasPendingPayment(settlements, payerId, payeeId, currency);

  useDialogDraft(() => ({ payerId, payeeId, amount, settledAt, paymentMethod, note }));

  const isFormValid = !pendingPayment && Boolean(payerId && payeeId && payerId !== payeeId && amount && amount > 0 && settledAt.trim());
  useEffect(() => { onValidityChange?.(isFormValid); }, [isFormValid, onValidityChange]);

  const memberOptions = members.map((m) => ({
    value: m.userId,
    label: user?.id != null && String(user.id) === String(m.userId) ? `${m.name} (${t('you')})` : m.name,
    icon: <Avatar src={m.avatarUrl || undefined} alt="" sx={{ width: 28, height: 28, fontSize: 12 }}>{m.name.slice(0, 1)}</Avatar>,
  }));

  const methodOptions = [
    {
      value: 'BANK_TRANSFER',
      label: t('methodBank'),
      icon: <AccountBalanceRoundedIcon sx={{ fontSize: '18px' }} />,
    },
    {
      value: 'CASH',
      label: t('methodCash'),
      icon: <AttachMoneyRoundedIcon sx={{ fontSize: '18px' }} />,
    },
    {
      value: 'OTHER',
      label: t('methodOther'),
      icon: <MoreHorizRoundedIcon sx={{ fontSize: '18px' }} />,
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    setError(null);
    if (pendingPayment) return;

    if (!payerId) {
      setError(tDialog('errors.payerRequired'));
      return;
    }

    if (!payeeId) {
      setError(tDialog('errors.payeeRequired'));
      return;
    }

    if (payerId === payeeId) {
      setError(tDialog('errors.samePerson'));
      return;
    }

    if (!amount || amount <= 0) {
      setError(tDialog('errors.invalidAmount'));
      return;
    }

    if (!settledAt || !settledAt.trim()) {
      setError(tDialog('errors.dateRequired'));
      return;
    }

    onSubmit({
      payerId,
      payeeId,
      amount,
      currency,
      settledAt,
      paymentMethod,
      note: note.trim() || undefined,
    });
  };

  return (
    <Box id={formId} component="form" onSubmit={handleSubmit} noValidate sx={financeFormSx}>
      <Stack component="fieldset" disabled={isLoading} spacing={1} sx={{ minWidth: 0, border: 0, p: 0, m: 0 }}>
        {error && (
          <Box
            sx={{
              p: 1.5,
              borderRadius: 'var(--app-radius-control)',
              bgcolor: 'error.light',
              color: 'error.dark',
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            {error}
          </Box>
        )}

        {pendingPayment && <Alert severity="info" role="status">{t('pendingPaymentNotice')}</Alert>}

        <AppNumberInput
          disabled={isLoading}
          emphasis="primary"
          size="small"
          label={tDialog('amountLabel')}
          value={amount}
          onValueChange={(num) => setAmount(num)}
          currencySuffix={currency}
          placeholder="0"
          fullWidth
          required
        />

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            gap: 1,
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <AppSelect
              size="small"
              autoWidth
              mobilePresentation="dropdown"
              showSelectedCheck
              MenuProps={compactDropdownMenuProps}
              required
              label={tDialog('payerLabel')}
              renderValue={(value) => memberOptions.find((item) => String(item.value) === String(value))?.label || ''}
              value={payerId}
              onChange={(e) => setPayerId(String(e.target.value))}
              options={
                fixedPayerId
                  ? memberOptions.filter((item) => item.value === fixedPayerId)
                  : memberOptions
              }
              disabled={isLoading || Boolean(fixedPayerId)}
              fullWidth
            />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <AppSelect
              size="small"
              autoWidth
              mobilePresentation="dropdown"
              showSelectedCheck
              MenuProps={compactDropdownMenuProps}
              required
              label={tDialog('payeeLabel')}
              disabled={isLoading}
              renderValue={(value) => memberOptions.find((item) => String(item.value) === String(value))?.label || ''}
              value={payeeId}
              onChange={(e) => setPayeeId(String(e.target.value))}
              options={memberOptions}
              fullWidth
            />
          </Box>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            gap: 1,
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <AppDatePicker
              includeTime
              required
              disabled={isLoading}
              label={tDialog('dateLabel')}
              value={settledAt}
              onChange={(value) => setSettledAt(value)}
            />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <AppSelect
              size="small"
              autoWidth
              mobilePresentation="dropdown"
              showSelectedCheck
              MenuProps={compactDropdownMenuProps}
              required
              label={tDialog('methodLabel')}
              disabled={isLoading}
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(e.target.value as PaymentMethod)
              }
              options={methodOptions}
              fullWidth
            />
          </Box>
        </Box>

        <AppTextField
          disabled={isLoading}
          label={tDialog('noteLabel')}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          multiline
          rows={2}
          placeholder={tDialog('notePlaceholder')}
          fullWidth
        />

      </Stack>
    </Box>
  );
};

export default RecordSettlementForm;
