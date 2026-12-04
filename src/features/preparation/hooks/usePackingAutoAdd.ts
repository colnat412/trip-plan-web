'use client';

import { useEffect, useRef, useState } from 'react';
import { useCreateChecklist } from '@/features/plan/hooks/usePlanMutation';
import type { PlanChecklist } from '@/features/plan/types';
import type { PackingSuggestions } from '../types';
import { usePackingSuggestions } from './usePreparation';

interface PackingAutoAddParams {
  tripId: string | number;
  language: string;
  checklists: PlanChecklist[];
  disabled: boolean;
  onSaved: () => void | Promise<unknown>;
  onBusyChange: (busy: boolean) => void;
}

const normalize = (title: string) => title.trim().normalize('NFKC').toLocaleLowerCase();

export default function usePackingAutoAdd({ tripId, language, checklists, disabled, onSaved, onBusyChange }: PackingAutoAddParams) {
  const ai = usePackingSuggestions(tripId, language);
  const create = useCreateChecklist({ tripId });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<'generate' | 'add' | null>(null);
  const [noNewItems, setNoNewItems] = useState(false);
  const pending = useRef<PackingSuggestions['items'] | null>(null);
  const saved = useRef(new Set<string>());
  const inFlight = useRef(false);
  const mounted = useRef(false);
  const latest = useRef({ checklists, onSaved, onBusyChange });
  useEffect(() => { latest.current = { checklists, onSaved, onBusyChange }; });
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (inFlight.current) latest.current.onBusyChange(false);
    };
  }, []);

  const generate = async () => {
    if (disabled || inFlight.current || !mounted.current) return;
    inFlight.current = true;
    setBusy(true); setError(null); setNoNewItems(false);
    latest.current.onBusyChange(true);
    let stage: 'generate' | 'add' = 'generate';
    let added = 0;
    try {
      // Keep unfinished suggestions on failure, so retry does not ask AI again.
      if (pending.current === null) {
        const response = await ai.mutateAsync({});
        if (!mounted.current) return;
        pending.current = [...response.data.items];
        saved.current.clear();
      }
      stage = 'add';
      while (pending.current.length && mounted.current) {
        const item = pending.current[0];
        const key = normalize(item.title);
        const exists = saved.current.has(key) || latest.current.checklists.some(row => normalize(row.title) === key);
        if (key && !exists) {
          await create.createChecklistAsync({ title: item.title.trim(), category: item.category });
          saved.current.add(key);
          added++;
        }
        pending.current.shift();
      }
      if (!mounted.current) return;
      setNoNewItems(saved.current.size === 0);
      pending.current = null;
    } catch {
      if (mounted.current) setError(stage);
    } finally {
      // Refresh the checklist once, including a partially successful batch.
      if (mounted.current && added > 0) {
        try { await latest.current.onSaved(); } catch { /* The query owns refresh errors. */ }
      }
      inFlight.current = false;
      if (mounted.current) {
        setBusy(false);
        latest.current.onBusyChange(false);
      }
    }
  };
  return { generate, busy, error, noNewItems };
}
