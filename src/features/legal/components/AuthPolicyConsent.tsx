'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Typography } from '@mui/material';
import { AppCheckbox } from '@/base/components/ui';
import AuthPolicyDialog from './AuthPolicyDialog';
import { createPolicyConsent, type PolicyConsent } from '../types';

interface Props {
  value: PolicyConsent | null;
  onChange: (consent: PolicyConsent | null) => void;
  disabled?: boolean;
}

export default function AuthPolicyConsent({ value, onChange, disabled }: Props) {
  const locale = useLocale();
  return <PolicyReader key={locale} value={value} onChange={onChange} disabled={disabled} />;
}

function PolicyReader({ value, onChange, disabled }: Props) {
  const t = useTranslations('legal');
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  return <>
    <AppCheckbox label={t.rich('consentLabel', {
      policies: chunks => <Typography component="a" href="#policies" aria-haspopup="dialog"
        aria-disabled={disabled || undefined} tabIndex={disabled ? -1 : undefined}
        sx={{ fontSize: 'inherit', color: disabled ? 'text.disabled' : 'primary.main', textDecoration: 'underline', textUnderlineOffset: '3px' }}
        onClick={event => { event.preventDefault(); event.stopPropagation(); if (!disabled) setOpen(true); }}>
        {chunks}
      </Typography>,
    })} checked={Boolean(value)} disabled={disabled}
      onChange={(checked) => onChange(checked ? createPolicyConsent(locale) : null)} />
    <AuthPolicyDialog open={open} onClose={() => setOpen(false)}
      onAccept={() => { onChange(createPolicyConsent(locale)); setOpen(false); }}
      onDecline={() => { onChange(null); setOpen(false); }} />
  </>;
}
