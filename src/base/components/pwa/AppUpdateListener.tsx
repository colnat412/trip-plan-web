'use client';

import { useEffect, useState } from 'react';
import { Snackbar } from '@mui/material';
import { useTranslations } from 'next-intl';
import AppButton from '../ui/AppButton';
import { listenForAppUpdate } from '@/base/pwa/app-update';

const AppUpdateListener = () => {
  const t = useTranslations('loading');
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    const version = process.env.NEXT_PUBLIC_APP_VERSION;
    if (process.env.NODE_ENV !== 'production' || !version) return;
    return listenForAppUpdate(version, () => setAvailable(true));
  }, []);
  return <Snackbar open={available} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    message={t('updateAvailable')}
    sx={{ top: 'max(24px, env(safe-area-inset-top, 0px))' }}
    action={<AppButton intent="secondary" onClick={() => window.location.reload()}>{t('updateNow')}</AppButton>} />;
};

export default AppUpdateListener;
