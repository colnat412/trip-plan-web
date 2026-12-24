import type { NextRequest } from 'next/server';
import { readMapsBody, requireMapsAccess } from '@/base/api/server/maps-access';
import { mapsErrorResponse, mapsJson } from '@/base/api/server/maps-common';
import { lookupPhotos } from './wikimedia';

export async function POST(request: NextRequest) {
  const denied = await requireMapsAccess(request);
  if (denied) return denied;
  try {
    const { titles, destination } = await readMapsBody(request);
    if (typeof destination !== 'string' || destination.length > 180 ||
      !Array.isArray(titles) || !titles.length || titles.length > 20 ||
      titles.some(t => typeof t !== 'string' || !t.trim() || t.length > 120 || /[|:\p{Cc}]/u.test(t))) {
      return mapsJson([], 400);
    }
    const signal = AbortSignal.any([request.signal, AbortSignal.timeout(7000)]);
    return mapsJson(await lookupPhotos(titles, destination, signal));
  } catch (error) {
    return mapsErrorResponse(error);
  }
}
