'use client';

import PeopleOutlineRoundedIcon from '@mui/icons-material/PeopleOutlineRounded';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useTripContext } from '@/features/trip/context/TripContext';
import { useActiveTripMembers } from '@/features/trip/hooks/useTripMembers';
import { formatCompactDateRange } from '@/base/utils/date';
import AppTripSwitcher from './AppTripSwitcher';
import { TRIP_WORKSPACE_ITEMS } from './navigation/trip-workspace';
import AppButton from '../ui/AppButton';

/** Shared trip context below the brand row; workspace tabs remain in the page layout. */
const AppTripWorkspaceHeader = () => {
  const t = useTranslations('navigation');
  const pathname = usePathname();
  const { activeTrip, openMembers } = useTripContext();
  const { activeMembers, isLoading, isStale, error } = useActiveTripMembers({ tripId: activeTrip?.id });
  const membersLabel = isLoading || isStale || error
    ? t('members')
    : t('membersCount', { count: activeMembers.length });
  const dateRange = activeTrip ? formatCompactDateRange(activeTrip.startDate, activeTrip.endDate) : '';

  return <AppTripSwitcher compact
    description={activeTrip ? [dateRange, membersLabel].filter(Boolean).join(' • ') : undefined}
    navigateOnSelect={!TRIP_WORKSPACE_ITEMS.some(item => item.href === pathname)}
    actions={activeTrip ? <AppButton intent="text" size="small" startIcon={<PeopleOutlineRoundedIcon />}
      onClick={() => openMembers(false)} sx={{ minHeight: 44 }}>
      {t('members')}
    </AppButton> : undefined} />;
};
export default AppTripWorkspaceHeader;
