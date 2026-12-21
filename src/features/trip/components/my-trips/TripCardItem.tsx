'use client';

import {
  Avatar,
  Box,
  Stack,
  Typography,
} from '@mui/material';
import AppEditIcon from '@/base/components/ui/AppEditIcon';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import FlightTakeoffRoundedIcon from '@mui/icons-material/FlightTakeoffRounded';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';
import { useTranslations } from 'next-intl';

import { AppActionMenu, AppButton } from '@/base/components/ui';
import { selectedSurface } from '@/base/theme/surfaces';
import { formatDateRange } from '@/base/utils';
import { useUserContext } from '@/features/user/context/UserContext';
import TripCompactCard from './TripCompactCard';
import type { Trip } from '../../types';
import { calculateTripDays } from '../../utils/helper';
import { getTripCoverUrl } from '../../utils/trip-cover';

export interface TripCardItemProps {
  trip: Trip;
  isActive?: boolean;
  onSelect: (trip: Trip) => void;
  onEdit?: (trip: Trip) => void;
  onDelete?: (trip: Trip) => void;
}

const TripCardItem = ({
  trip,
  isActive = false,
  onSelect,
  onEdit,
  onDelete,
}: TripCardItemProps) => {
  const t = useTranslations('myTrips');
  const { user } = useUserContext();

  const isOwner =
    user?.id !== undefined &&
    trip.ownerId !== undefined &&
    String(trip.ownerId) === String(user.id);

  const durationDays = calculateTripDays(trip.startDate, trip.endDate);

  return (
    <>
      <TripCompactCard trip={trip} isActive={isActive} isOwner={isOwner}
        onSelect={onSelect} onEdit={onEdit} onDelete={onDelete} />
      <Box data-app-surface="card" onClick={() => onSelect(trip)} sx={{
        display: { xs: 'none', sm: 'flex' }, flexDirection: 'column', minWidth: 0, height: '100%',
        borderRadius: 'var(--app-radius-card)', overflow: 'hidden', border: 1,
        borderColor: isActive ? 'primary.main' : 'divider', bgcolor: 'background.paper', cursor: 'pointer',
        '&:hover': { borderColor: 'primary.main' },
      }}>
        <Box sx={{ position: 'relative', height: 132, flexShrink: 0, bgcolor: 'action.hover' }}>
          <Avatar src={getTripCoverUrl(trip)} alt={trip.name} variant="square"
            sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', bgcolor: 'action.hover', color: 'text.secondary' }}>
            <PhotoCameraOutlinedIcon sx={{ fontSize: 28 }} />
          </Avatar>
        </Box>
        <Stack spacing={1} sx={{ p: 1.5, flex: 1, minWidth: 0 }}>
          <Stack spacing={0.5} sx={{ minWidth: 0 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'baseline', minWidth: 0 }}>
              <Typography component="h2" noWrap title={trip.name} sx={{ flex: 1, minWidth: 0, fontSize: 15, fontWeight: 600 }}>{trip.name}</Typography>
              <Typography component="span" sx={{ flexShrink: 0, fontSize: 11, fontWeight: 600, color: 'text.secondary' }}>{trip.baseCurrency}</Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} sx={{ minWidth: 0, alignItems: 'center', color: 'text.secondary' }}>
              <LocationOnOutlinedIcon sx={{ fontSize: 15, flexShrink: 0 }} />
              <Typography noWrap title={trip.destination} sx={{ minWidth: 0, fontSize: 12 }}>{trip.destination || t('noDestination')}</Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', flexWrap: 'wrap', color: 'text.secondary' }}>
              <CalendarTodayOutlinedIcon sx={{ fontSize: 14 }} />
              <Typography sx={{ fontSize: 12 }}>{formatDateRange(trip.startDate, trip.endDate)}</Typography>
            </Stack>
            <Typography noWrap sx={{ fontSize: 12, color: 'text.secondary' }}>
              {durationDays} {t('daysLabel')} · {Math.max(1, durationDays - 1)} {t('nightsLabel')}
            </Typography>
            {trip.description && <Typography noWrap title={trip.description} sx={{ fontSize: 12, color: 'text.secondary' }}>{trip.description}</Typography>}
          </Stack>
          <Stack spacing={1} sx={{ flex: 1, justifyContent: 'flex-end', minWidth: 0 }}>
            <Stack direction="row" spacing={1} sx={{ justifyContent: 'space-between', alignItems: 'center', minHeight: 20 }}>
              <Typography sx={{ fontSize: 11, color: 'text.secondary' }}>{isOwner ? t('roleOwner') : t('roleMember')}</Typography>
              {isActive && <Typography sx={{ fontSize: 11, fontWeight: 600, color: 'primary.main' }}>{t('selected')}</Typography>}
            </Stack>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }} onClick={event => event.stopPropagation()}>
              <AppButton size="small" intent="secondary" selected={isActive} data-liquid-skip onClick={event => {
                event.stopPropagation(); onSelect(trip);
              }} startIcon={<FlightTakeoffRoundedIcon sx={{ fontSize: 16 }} />} sx={theme => ({
                flex: 1, minWidth: 0, fontSize: 13,
                // Match filters even when the surrounding workspace applies Liquid selected styles.
                ...(isActive && { '&&&': selectedSurface(theme) }),
              })}>
                {t('viewTrip')}
              </AppButton>
              {isOwner && (onEdit || onDelete) && <AppActionMenu sheetTitle={trip.name} ariaLabel={`${t('colActions')}: ${trip.name}`} minTouchTarget items={[
                ...(onEdit ? [{ id: 'edit', label: t('edit'), icon: <AppEditIcon fontSize="small" />, onClick: () => onEdit(trip) }] : []),
                ...(onDelete ? [{ id: 'delete', label: t('delete'), icon: <DeleteOutlineRoundedIcon fontSize="small" />, danger: true, onClick: () => onDelete(trip) }] : []),
              ]} />}
            </Stack>
          </Stack>
        </Stack>
      </Box>
    </>
  );
};

export default TripCardItem;
