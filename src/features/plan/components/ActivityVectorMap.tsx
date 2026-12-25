'use client';

import { useEffect, useRef, useState } from 'react';
import { Box, ButtonBase, useMediaQuery, useTheme } from '@mui/material';
import { useTranslations } from 'next-intl';
import type { Map as VietmapMap } from '@vietmap/vietmap-gl-js';
import '@vietmap/vietmap-gl-js/dist/vietmap-gl.css';
import type { MapCoordinates } from '@/base/types/maps';

import { createCurrentLocationDot } from '@/base/utils/place-map-markers';
import { venuesAt, vectorStyleUrl, type Venue } from '@/base/utils/map-venues';

interface Props {
  center?: MapCoordinates | null;
  currentLocation?: MapCoordinates | null;
  point?: MapCoordinates | null;
  onChoose: (venue: Venue) => void;
  onPick: (point: MapCoordinates) => void;
  onFallback: () => void;
}

export default function ActivityVectorMap({ center, point, currentLocation, onChoose, onPick, onFallback }: Props) {
  const t = useTranslations('interactiveMap');
  const container = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<VietmapMap>();
  const [choices, setChoices] = useState<Venue[]>([]);
  const handlers = useRef({ onChoose, onPick, onFallback });
  useEffect(() => { handlers.current = { onChoose, onPick, onFallback }; }, [onChoose, onPick, onFallback]);

  useEffect(() => {
    let active = true;
    let instance: VietmapMap | undefined;
    let observer: ResizeObserver | undefined;
    const fallback = () => { if (active) handlers.current.onFallback(); };
    const timer = window.setTimeout(fallback, 12000);
    const start = async () => {
      const style = vectorStyleUrl();
      if (!style) return fallback();
      const sdk = await import('@vietmap/vietmap-gl-js/dist/vietmap-gl.js');
      if (!active || !container.current) return;
      const view = new sdk.Map({
        container: container.current,
        style,
        center: [106, 16], zoom: 4.5,
      });
      instance = view;
      view.on('load', () => {
        if (!active) return;
        clearTimeout(timer);
        if (!view.getStyle().layers.some(layer => 'source-layer' in layer && layer['source-layer'] === 'poi')) return fallback();
        setMap(view);
      });
      view.on('error', event => {
        const status = (event.error as { status?: number }).status;
        if (status === 401 || status === 403) fallback();
      });
      view.on('movestart', () => setChoices([]));
      view.on('click', event => {
        // A label can be several metres away from its icon. Use the feature's own point.
        const venues = venuesAt(view.queryRenderedFeatures(event.point));
        if (venues.length > 1) return setChoices(venues);
        setChoices([]);
        if (venues.length === 1) handlers.current.onChoose(venues[0]);
        else handlers.current.onPick({ latitude: event.lngLat.lat, longitude: event.lngLat.wrap().lng });
      });
      observer = new ResizeObserver(() => view.resize());
      observer.observe(container.current);
    };
    void start().catch(fallback);
    return () => {
      active = false;
      clearTimeout(timer);
      observer?.disconnect();
      instance?.remove();
    };
  }, []);

  const lat = center?.latitude;
  const lng = center?.longitude;
  useEffect(() => {
    if (map && lat != null && lng != null) map.jumpTo({ center: [lng, lat], zoom: Math.max(map.getZoom(), 15) });
  }, [map, lat, lng]);

  const color = useTheme().palette.info.main;
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  useEffect(() => {
    if (!map || !currentLocation) return;
    const position: [number, number] = [currentLocation.longitude, currentLocation.latitude];
    map.easeTo({ center: position, zoom: 14, duration: reducedMotion ? 0 : 300 });
    let active = true;
    let marker: import('@vietmap/vietmap-gl-js').Marker | undefined;
    void import('@vietmap/vietmap-gl-js/dist/vietmap-gl.js').then(sdk => {
      if (!active) return;
      const element = createCurrentLocationDot(color, t('currentLocation'));
      element.style.pointerEvents = 'none';
      marker = new sdk.Marker({ element, anchor: 'center' }).setLngLat(position).addTo(map);
    });
    return () => { active = false; marker?.remove(); };
  }, [map, currentLocation, color, reducedMotion, t]);

  const pinLat = point?.latitude;
  const pinLng = point?.longitude;
  useEffect(() => {
    if (!map || pinLat == null || pinLng == null) return;
    let active = true;
    let marker: import('@vietmap/vietmap-gl-js').Marker | undefined;
    void import('@vietmap/vietmap-gl-js/dist/vietmap-gl.js').then(sdk => {
      if (!active) return;
      marker = new sdk.Marker({ color: '#1047b9' }).setLngLat([pinLng, pinLat]).addTo(map);
      marker.getElement().style.pointerEvents = 'none';
    });
    return () => { active = false; marker?.remove(); };
  }, [map, pinLat, pinLng]);

  return <>
    <Box ref={container} role="region" aria-label={t('mapLabel')} sx={{ width: '100%', height: '100%' }} />
    {!!choices.length && <Box sx={{ position: 'absolute', bottom: 8, left: 8, right: 8, maxHeight: '50%',
      overflowY: 'auto', bgcolor: 'background.paper', borderRadius: 'var(--app-radius-control)' }}>
      {choices.map(venue => <ButtonBase key={JSON.stringify(venue)} onClick={() => { setChoices([]); onChoose(venue); }}
        sx={{ display: 'block', width: '100%', minHeight: 44, px: 1.5, textAlign: 'left' }}>{venue.name}</ButtonBase>)}
    </Box>}
  </>;
}
