'use client';

import { Box, IconButton, Tooltip } from '@mui/material';
import PeopleOutlineRoundedIcon from '@mui/icons-material/PeopleOutlineRounded';
import { useTranslations } from 'next-intl';
import { useTripContext } from '@/features/trip/context/TripContext';
import { formatDateRange } from '@/base/utils';
import AppBackHeader from '../ui/AppBackHeader';
import AppBackButton from '../ui/AppBackButton';
import AppTripSwitcher from './AppTripSwitcher';

interface AppTripWorkspaceHeaderProps {
  selectable?: boolean;
}

const AppTripWorkspaceHeader = ({ selectable = false }: AppTripWorkspaceHeaderProps) => {
  const t = useTranslations('navigation');
  const { activeTrip, openMembers } = useTripContext();
  if (selectable) return <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0, minHeight: 56, py: 0.5 }}>
    <AppBackButton href="/trips" />
    <Box sx={{ flex: 1, minWidth: 0 }}><AppTripSwitcher navigateOnSelect={false} /></Box>
    {activeTrip && <Tooltip title={t('members')}><IconButton color="primary" aria-label={t('members')}
      onClick={() => openMembers(false)} sx={{ width: 44, height: 44, flexShrink: 0 }}>
      <PeopleOutlineRoundedIcon sx={{ fontSize: 20 }} />
    </IconButton></Tooltip>}
  </Box>;
  return <AppBackHeader title={activeTrip?.name ?? t('chooseTrip')} titleAlign="left" backHref="/trips"
    description={activeTrip ? formatDateRange(activeTrip.startDate, activeTrip.endDate) : undefined}
    actions={activeTrip ? <Tooltip title={t('members')}><IconButton color="primary" aria-label={t('members')} onClick={() => openMembers(false)} sx={{ width: 44, height: 44 }}><PeopleOutlineRoundedIcon sx={{ fontSize: 20 }} /></IconButton></Tooltip> : undefined} />;
};
export default AppTripWorkspaceHeader;
