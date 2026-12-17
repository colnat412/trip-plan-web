'use client';

import { useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import {
  AppButton, AppLoadingIndicator, AppInteractiveMap,
} from '@/base/components/ui';
import { useMapLocation } from '@/base/hooks';
import usePlanMapStops from '../hooks/usePlanMapStops';
import type { PlanActivity } from '../types';



// Tâm mặc định (Việt Nam) chỉ dùng khi chưa có điểm nào; bản đồ được fitBounds ngay khi có điểm.
const DEFAULT_CENTER = { latitude: 16.05, longitude: 108.2 };

export interface PlanMapPanelProps {
  // Chỉ hoạt động của ngày đang chọn.
  activities: PlanActivity[];
  destination?: string;
  loadingActivities?: boolean;
  bottomInset?: number;
  onSelectActivity?: (id: string) => void;
}

const PlanMapPanel = ({
  activities, destination = '', loadingActivities = false, bottomInset = 0, onSelectActivity,
}: PlanMapPanelProps) => {
  const t = useTranslations('plan.map');
  const locationText = useTranslations('locationMap');
  const mapText = useTranslations('interactiveMap');
  const [selectedId, setSelectedId] = useState('');
  const { stops, loading } = usePlanMapStops(
    loadingActivities ? [] : activities, destination,
  );
  const showDestination = !loading && !loadingActivities && stops.length === 0;
  const fallback = useMapLocation(showDestination ? destination.trim() : '');
  const busy = loading || loadingActivities || fallback.loading;
  const destinationUnavailable = showDestination && !!destination.trim() && !fallback.loading && !fallback.location;

  return (
      <Box component="section" data-liquid-region="map" aria-busy={busy} sx={{
        position: 'relative', width: '100%',
        height: '100%', minWidth: 0,
        bgcolor: 'action.hover', overflow: 'hidden',
      }}>
        {/* Một bản đồ duy nhất luôn mounted: đổi ngày chỉ đổi điểm dừng và tự zoom vừa các điểm. */}
        <AppInteractiveMap coordinates={stops[0]?.coordinates ?? fallback.location?.coordinates ?? DEFAULT_CENTER} title={t('title')}
          stops={stops} selectedId={selectedId} onSelectStop={id => { setSelectedId(id); onSelectActivity?.(id); }} bottomInset={bottomInset} />
        {busy ? (
          <Box sx={{
            position: 'absolute', inset: 0, bottom: bottomInset, display: 'flex', alignItems: 'center',
            justifyContent: 'center', pointerEvents: 'none',
          }}>
            <AppLoadingIndicator />
          </Box>
        ) : destinationUnavailable && (
          <Stack role="status" spacing={2} sx={{ position: 'absolute', inset: 0, bottom: bottomInset,
            overflow: 'auto', bgcolor: 'background.paper', alignItems: 'center', justifyContent: 'center', p: 2 }}>
            <Typography color="text.secondary">{locationText('unavailable')}</Typography>
            <AppButton intent="secondary" onClick={() => { void fallback.refetch().catch(() => undefined); }}>
              {mapText('retry')}
            </AppButton>
          </Stack>
        )}

      </Box>
  );
};

export default PlanMapPanel;
