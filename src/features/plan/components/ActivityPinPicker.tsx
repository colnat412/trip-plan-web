'use client';

import { useState, type ReactNode } from 'react';
import { Box, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import MyLocationRoundedIcon from '@mui/icons-material/MyLocationRounded';
import useDeviceLocation from '@/base/hooks/use-device-location';
import MapOutlined from '@mui/icons-material/MapOutlined';
import { useTranslations } from 'next-intl';
import ActivityVectorMap from './ActivityVectorMap';
import AppPlaceMap from '@/base/components/ui/AppPlaceMap';
import LocationAutocompleteInput, { type PlacePrediction } from './LocationAutocompleteInput';
import { pickerCategories, usePickerPlaces } from '../hooks/usePickerPlaces';
import { AppButton, AppDialog, AppFilterChip, AppLoadingIndicator, AppToast } from '@/base/components/ui';
import useMapLocation from '@/base/hooks/use-map-location';
import type { MapCoordinates } from '@/base/types/maps';

interface Props {
  pin?: MapCoordinates | null;
  destination?: string;
  disabled?: boolean;
  compact?: boolean;
  iconOnly?: boolean;
  onChange: (value: MapCoordinates, label?: string, title?: string) => void;
}

export default function ActivityPinPicker({ pin, destination, disabled, compact, iconOnly, onChange }: Props) {
  const t = useTranslations('plan.pin');
  const [open, setOpen] = useState(false);
  const actionLabel = pin ? t('change') : t('pick');
  const openMap = () => setOpen(true);
  return <>
    {iconOnly ? (
      <Tooltip title={disabled ? '' : actionLabel}>
        <IconButton type="button" color="primary" aria-label={actionLabel} disabled={disabled} onClick={openMap}
          sx={{ width: compact ? 36 : 44, height: compact ? 36 : 44, flexShrink: 0, borderRadius: 'var(--app-radius-control)', bgcolor: 'background.paper' }}>
          <MapOutlined fontSize="small" />
        </IconButton>
      </Tooltip>
    ) : (
      <Box>
        <AppButton type="button" intent="text" size="small" disabled={disabled} startIcon={<MapOutlined />}
          sx={compact ? { px: 1.5, py: 0.75, minHeight: 34, whiteSpace: 'normal', textAlign: 'left',
            '& .MuiButton-startIcon': { ml: 0, mr: 0.75 } } : undefined}
          onClick={openMap}>
          {actionLabel}
        </AppButton>
      </Box>
    )}
    {open && <PinDialog pin={pin} destination={destination} onChange={onChange} onClose={() => setOpen(false)} />}
  </>;
}

export function LocationFieldRow({ children, ...props }: Omit<Props, 'iconOnly'> & { children: ReactNode }) {
  return <Box sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', gap: 1, alignItems: 'start', minWidth: 0 }}>
    {children}
    <ActivityPinPicker {...props} iconOnly />
  </Box>;
}

export function DestinationMapButton({ value, onChange, maxLength = 200 }: {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
}) {
  return <ActivityPinPicker iconOnly compact destination={value} onChange={(point, label, title) =>
    onChange((title || label || pointLabel(point)).slice(0, maxLength))} />;
}

export const pointLabel = (point: MapCoordinates) => point.latitude.toFixed(6) + ', ' + point.longitude.toFixed(6);

function PinDialog({ pin, destination, onChange, onClose }: Props & { onClose: () => void }) {
  const t = useTranslations('plan.pin');
  const explore = useTranslations('explore');
  const device = useDeviceLocation();
  const locateLabel = explore(device.locating ? 'locating' : 'currentLocation');
  const [raster, setRaster] = useState(false);
  const [query, setQuery] = useState('');
  const [place, setPlace] = useState<PlacePrediction | null>(null);
  const [picked, setPicked] = useState<MapCoordinates | null>(pin ?? null);
  const { location } = useMapLocation(!pin && !place && !picked ? destination ?? '' : '');
  const lookup = useMapLocation(place && !place.coordinates ? query : '');
  const coordinates = place?.coordinates ?? lookup.location?.coordinates;
  const selected = place && coordinates ? { ...coordinates, id: place.placeId, title: place.mainText } : null;
  const point = picked ?? coordinates;
  const initialCenter = device.coordinates ? undefined : pin ?? location?.coordinates;
  const nearby = usePickerPlaces(picked && picked !== pin ? picked : null);
  const label = place ? place.description || [place.mainText, place.secondaryText].filter(Boolean).join(', ') : nearby.address;
  const dropPin = (point: MapCoordinates) => {
    setPicked(point);
    setPlace(null);
    setQuery('');
  };
  const selectMarker = (id: string) => {
    const item = nearby.getPlace(id);
    if (!item?.coordinates) return;
    setPicked(null);
    setQuery('');
    setPlace(item);
  };
  return (
    <AppDialog open title={t('pick')} onClose={onClose} mobilePresentation="sheet"
      actions={<AppButton type="button" disabled={!point} onClick={() => {
        if (!point) return;
        onChange(point, label ? label.slice(0, 255) : undefined, place?.mainText);
        onClose();
      }}>
        {t('confirm')}
      </AppButton>}>
      <Stack spacing={1.25}>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', gap: 1, alignItems: 'center' }}>
          <LocationAutocompleteInput value={query} destination={destination} label={t('search')}
            onChange={value => { setQuery(value); setPlace(null); setPicked(null); }}
            onPlaceSelect={setPlace} />
          <Tooltip title={locateLabel}>
            <Box component="span" sx={{ display: 'flex' }}>
              <IconButton type="button" aria-label={locateLabel} aria-busy={device.locating}
                disabled={device.locating} onClick={device.locate} color="primary"
                sx={{ width: 44, height: 44, borderRadius: 'var(--app-radius-control)', border: 1, borderColor: 'divider' }}>
                {device.locating ? <AppLoadingIndicator /> : <MyLocationRoundedIcon fontSize="small" />}
              </IconButton>
            </Box>
          </Tooltip>
        </Box>
        {raster && <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {pickerCategories.map(key => <AppFilterChip key={key} label={t(key)}
            disabled={!nearby.area} selected={nearby.category === key}
            onClick={() => nearby.search(key)} />)}
        </Stack>}
        <Box sx={{ position: 'relative', height: 'min(42dvh, 360px)', borderRadius: 'var(--app-radius-control)', overflow: 'hidden' }}>
          {!raster ? <ActivityVectorMap center={coordinates ?? initialCenter} point={point} currentLocation={device.coordinates}
            onFallback={() => setRaster(true)} onPick={dropPin}
            onChoose={({ name, latitude, longitude }) => {
              setQuery('');
              setPicked(null);
              setPlace({ mainText: name, description: name, secondaryText: '', placeId: latitude + ',' + longitude,
                source: 'vietmap', coordinates: { latitude, longitude } });
            }} /> : <AppPlaceMap pins={nearby.pins} picked={picked} selected={selected} initialCenter={initialCenter}
            currentLocation={device.coordinates} locationVersion={device.version}
            onBoundsChange={nearby.onBoundsChange} onSelect={selectMarker}
            onPick={dropPin} />}
          {raster && nearby.area && (nearby.moved || nearby.error || nearby.loading) && (
            <AppButton size="small" type="button" intent="secondary" disabled={nearby.loading && !nearby.moved}
              onClick={() => nearby.search(nearby.category)}
              sx={{ position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)', bgcolor: 'background.paper' }}>
              {t(nearby.loading && !nearby.moved ? 'loading' : 'searchArea')}
            </AppButton>
          )}
        </Box>
        <Box role="status" sx={{ overflowWrap: 'anywhere' }}>
          {place && coordinates ? <>
            <Typography variant="subtitle2">{place.mainText}</Typography>
            {place.description !== place.mainText && <Typography variant="body2" color="text.secondary">
              {place.secondaryText || place.description}
            </Typography>}
          </> : <Typography variant="body2" color="text.secondary">
            {place ? t(lookup.loading ? 'locating' : 'notFound')
              : nearby.locating ? t('locating')
              : nearby.address ? t('nearest', { address: nearby.address })
              : picked && picked !== pin ? t('manual')
              : !raster ? t('nativeHint')
              : nearby.error ? t('unavailable')
              : !nearby.area ? t('zoomIn')
              : !nearby.loading && !nearby.pins.length ? t('empty') : t('hint')}
          </Typography>}
        </Box>
      </Stack>
      <AppToast open={Boolean(device.error)} severity="error" onClose={device.clearError}
        message={device.error ? explore(device.error) : ''} />
    </AppDialog>
  );
}
