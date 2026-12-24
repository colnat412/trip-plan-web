import type { MapCoordinates } from '@/base/types/maps';

export type Venue = MapCoordinates & { name: string };

export function vectorStyleUrl() {
  const key = process.env.NEXT_PUBLIC_VIETMAP_TILE_KEY?.trim();
  return key ? 'https://maps.vietmap.vn/maps/styles/tm/style.json?' + new URLSearchParams({ apikey: key }) : null;
}

export function venuesAt(features: Array<{
  sourceLayer?: string;
  geometry: GeoJSON.Geometry;
  properties: GeoJSON.GeoJsonProperties;
}>) {
  const venues = new Map<string, Venue>();
  for (const feature of features) {
    if (feature.geometry.type !== 'Point' || !['poi', 'place', 'admin_point'].includes(feature.sourceLayer ?? '')) continue;
    const name = typeof feature.properties?.name === 'string' ? feature.properties.name.trim() : '';
    const [longitude, latitude] = feature.geometry.coordinates;
    if (!name || !Number.isFinite(latitude) || !Number.isFinite(longitude) ||
        Math.abs(latitude) > 90 || Math.abs(longitude) > 180) continue;
    venues.set(JSON.stringify([name, longitude, latitude]), { name, longitude, latitude });
  }
  return [...venues.values()];
}
