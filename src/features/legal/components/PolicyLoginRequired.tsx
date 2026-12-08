'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Stack } from '@mui/material';
import { AppButton, AppLoadingState } from '@/base/components/ui';
import Alert from '@/base/components/ui/AppAlert';

/** Existing sessions without consent must return to the public login form. */
export default function PolicyLoginRequired() {
  const t = useTranslations('legal');
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    void fetch('/api/auth/clear-session', { method: 'POST' }).then(response => {
      if (!response.ok) throw new Error('Unable to clear session');
      if (active) window.location.replace('/login');
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [attempt]);
  return <Stack spacing={2} sx={{ minHeight: '100dvh', p: 3, alignItems: 'center', justifyContent: 'center' }}>
    {failed ? <>
      <Alert severity="error">{t('saveError')}</Alert>
      <AppButton onClick={() => { setFailed(false); setAttempt(value => value + 1); }}>{t('retry')}</AppButton>
    </> : <AppLoadingState />}
  </Stack>;
}
