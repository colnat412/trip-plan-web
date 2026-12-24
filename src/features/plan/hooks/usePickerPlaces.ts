'use client';

import { useMemo, useState } from 'react';
import { useDebouncedValue, useQueryGet } from '@/base/hooks';
import type { PlaceMapBounds } from '@/base/components/ui/AppPlaceMap';
import type { MapCoordinates, MapPlacePrediction } from '@/base/types/maps';

export const pickerCategories = ['food', 'coffee', 'visit', 'stay'] as const;
type Category = typeof pickerCategories[number];
type Results = { predictions: MapPlacePrediction[] };
type Area = { q: string; radius: number };

function searchArea({ north, south, east, west }: PlaceMapBounds): Area | null {
  const lat = (north + south) / 2;
  const width = (east - west) * Math.cos(lat * Math.PI / 180);
  const span = Math.min(north - south, width);
  if (span <= 0 || span > 0.15) return null;
  // Keep the search circle within the shorter visible axis, with room for marker icons.
  return {
    q: lat.toFixed(5) + ',' + ((east + west) / 2).toFixed(5),
    radius: Math.max(50, Math.min(5000, Math.round(span * 48000))),
  };
}

export function usePickerPlaces(manualPin: MapCoordinates | null) {
  const [area, setArea] = useState<Area | null>(null);
  const [searched, setSearched] = useState<Area | null>(null);
  const [category, setCategory] = useState<Category>('food');
  const nearby = useQueryGet<Results>({
    queryKey: ['maps', 'nearby', searched?.q, searched?.radius, category],
    endPoint: '/maps/nearby',
    config: { params: { ...searched, category } },
    enabled: !!searched,
  });
  const pins = useMemo(() => nearby.isStale || nearby.error ? [] :
    (nearby.data?.predictions ?? []).flatMap(place => place.coordinates
      ? [{ ...place.coordinates, id: place.placeId, title: place.mainText }] : []),
  [nearby.data, nearby.error, nearby.isStale]);

  const point = manualPin ? manualPin.latitude.toFixed(6) + ',' + manualPin.longitude.toFixed(6) : '';
  const settled = useDebouncedValue(point, 350);
  const reverse = useQueryGet<Results>({
    queryKey: ['maps', 'reverse', point],
    endPoint: '/maps/reverse',
    config: { params: { q: point } },
    enabled: !!point && point === settled,
  });

  return {
    pins, category, area,
    moved: !!area && (area.q !== searched?.q || area.radius !== searched?.radius),
    loading: !!searched && !nearby.error && (nearby.isFetching || nearby.isStale),
    error: nearby.error,
    getPlace: (id: string) => nearby.data?.predictions.find(place => place.placeId === id),
    onBoundsChange: (bounds: PlaceMapBounds) => {
      const next = searchArea(bounds);
      setArea(next);
      // Load once on first local view. Subsequent pans require an explicit search.
      if (next) setSearched(previous => previous ?? next);
    },
    search: (next: Category) => {
      if (!area) return;
      if (category === next && searched?.q === area.q && searched.radius === area.radius) {
        if (nearby.error) void nearby.refetch().catch(() => undefined);
        return;
      }
      setCategory(next);
      setSearched(area);
    },
    locating: !!point && !reverse.error && (point !== settled || reverse.isStale || reverse.isFetching),
    address: point && !reverse.error && !reverse.isStale ? reverse.data?.predictions[0]?.description : undefined,
  };
}
