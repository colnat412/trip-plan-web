'use client';

import { useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import AppSpotlightTour, { type SpotlightStep } from '@/base/components/ui/AppSpotlightTour';
import { useUserContext } from '@/features/user/context/UserContext';
import { useTripContext } from '@/features/trip/context/TripContext';

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener('vivu-guide-complete', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('vivu-guide-complete', callback);
  };
}

export default function FirstVisitGuide() {
  const { user } = useUserContext();
  const { activeTrip, isCreateTripOpen, isMembersOpen } = useTripContext();
  const pathname = usePathname();
  const workspace = ['/plan', '/expenses', '/settlement', '/notes'].includes(pathname);
  // Do not compete with dialogs or introduce workspace tabs without a trip.
  if (!user?.policiesAcceptedAt || !user.policiesVersion || isCreateTripOpen || isMembersOpen || (workspace && !activeTrip)) return null;
  const group = workspace ? 'workspace' : 'main';
  return <Guide key={String(user.id) + group} userId={String(user.id)} group={group} />;
}

function Guide({ userId, group }: { userId: string; group: 'main' | 'workspace' }) {
  const t = useTranslations('onboarding');
  // People who saw the old text dialog also get the new spotlight tour once.
  const storageKey = `vivu:guide:v2:${group}:${userId}`;
  const seen = useSyncExternalStore(subscribe, () => {
    try { return localStorage.getItem(storageKey) === 'done'; } catch { return false; }
  }, () => true);
  const [closed, setClosed] = useState(false);
  const finish = () => {
    setClosed(true);
    try {
      localStorage.setItem(storageKey, 'done');
      window.dispatchEvent(new Event('vivu-guide-complete'));
    } catch { /* Dismiss for this visit even when storage is unavailable. */ }
  };
  const steps: SpotlightStep[] = group === 'workspace'
    ? (['plan', 'expenses', 'settlement'] as const).map(id => ({
      target: `nav-${id}`, title: t(`steps.${id}.title`), description: t(`steps.${id}.body`),
    }))
    : [
      { target: 'create-trip', fallbackTarget: 'nav-trips', title: t('steps.trip.title'),
        description: t('spotlight.create'), fallbackDescription: t('spotlight.createFallback') },
      ...(['trips', 'templates', 'profile'] as const).map(id => ({
        target: `nav-${id}`, title: t(`spotlight.${id}Title`), description: t(`spotlight.${id}`),
      })),
    ];
  if (seen || closed) return null;
  return <AppSpotlightTour steps={steps} onFinish={finish} skipLabel={t('skip')} nextLabel={t('continue')}
    finishLabel={t('start')} progressLabel={(current, total) => t('progress', { current, total })} />;
}
