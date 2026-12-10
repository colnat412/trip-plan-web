'use client';

import { useTranslations } from 'next-intl';
import AppLoadingIndicator from './AppLoadingIndicator';

interface AppMascotLoadingProps { message?: string }

export default function AppMascotLoading({ message }: AppMascotLoadingProps) {
  const t = useTranslations('loading');
  // Keep the existing loading API while the mascot is temporarily replaced.
  return <AppLoadingIndicator aria-label={message ?? t('label')} />;
}
