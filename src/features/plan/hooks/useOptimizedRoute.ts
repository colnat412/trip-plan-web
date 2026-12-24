'use client';

import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import type { MapCoordinates } from '@/base/types/maps';
import { axiosClient } from '@/base/api/axios-client';

export type Mode = 'SMART' | 'FASTEST' | 'SHORTEST';
export type SchedulePin = MapCoordinates & { label?: string };
export interface Settings {
  revision: number;
  pins: Record<string, SchedulePin>;
  stayIds: string[];
  mode: Mode;
  departure: string;
  startActivityId: string;
  updateTimes: boolean;
  bufferMinutes: number;
  durations: Record<string, number>;
}
interface Route {
  score: { meters: number; travelMinutes: number; waitMinutes: number; late: number; missing: number };
  issue: string | null;
  visits: { id: string; fromId: string; start: string | null; end: string | null; travel: number; waitMinutes: number }[];
}
interface Preview {
  unresolved?: string[];
  preserved?: string[];
  omittedLegs?: number;
  status: 'PARTIAL' | 'PARTIAL_UNCHANGED' | 'KEEP_ORIGIN' | 'READY' | 'UNCHANGED' | 'TOO_FEW' | 'TOO_MANY' | 'STATUS' | 'LOCKED' | 'LOCATION'
    | 'TIME' | 'DEPARTURE' | 'NO_ROUTE' | 'LATE' | 'DAY_LIMIT';
  problemId?: string;
  comparison?: { original: Route; proposed: Route };
  proposalToken?: string;
}

export default function useOptimizedRoute(path: string, settings: Settings, onSaved: () => void, onStale: () => void) {
  const key = JSON.stringify([path, settings]);
  const [preview, setPreview] = useState<{ key: string; data: Preview }>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<'' | 'failed' | 'limit' | 'denied'>('');
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => active.current?.abort(), []);
  const result = preview?.key === key ? preview.data : undefined;
  const submit = async () => {
    if (active.current) return;
    const controller = new AbortController();
    active.current = controller;
    setBusy(true);
    setError('');
    try {
      if (result?.proposalToken) {
        await axiosClient.post(path + '/apply', { proposalToken: result.proposalToken }, { signal: controller.signal });
        if (!controller.signal.aborted) onSaved();
      } else {
        const response = await axiosClient.post<{ data: Preview }>(path + '/preview', settings, { signal: controller.signal });
        if (!controller.signal.aborted) setPreview({ key, data: response.data.data });
      }
    } catch (cause) {
      if (controller.signal.aborted) return;
      const code = axios.isAxiosError(cause) ? cause.response?.status : null;
      if (code === 409) onStale();
      else setError(code === 429 ? 'limit' : code === 403 ? 'denied' : 'failed');
    } finally {
      active.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  };
  return { result, busy, error, submit, reset: () => { setPreview(undefined); setError(''); } };
}
