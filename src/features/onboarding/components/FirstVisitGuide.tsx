'use client';

import { useCallback, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import AppSpotlightTour, { type SpotlightStep } from '@/base/components/ui/AppSpotlightTour';
import { useUserContext } from '@/features/user/context/UserContext';
import { useTripContext } from '@/features/trip/context/TripContext';

const seenInSession = new Set<string>();

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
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
  const storageKey = `vivu:guide:v2:${group}:${userId}`;
  const seen = useSyncExternalStore(subscribe, () => {
    try { return seenInSession.has(storageKey) || localStorage.getItem(storageKey) === 'done'; }
    catch { return seenInSession.has(storageKey); }
  }, () => true);
  const [started, setStarted] = useState(false);
  const [closed, setClosed] = useState(false);
  const start = useCallback(() => {
    setStarted(true);
    seenInSession.add(storageKey);
    try { localStorage.setItem(storageKey, 'done'); }
    catch { /* The in-memory marker still covers navigation in this session. */ }
  }, [storageKey]);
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
  if (closed || (seen && !started)) return null;
  return <AppSpotlightTour steps={steps} onStart={start} onFinish={() => setClosed(true)} skipLabel={t('skip')} nextLabel={t('continue')}
    finishLabel={t('start')} progressLabel={(current, total) => t('progress', { current, total })} />;
}
