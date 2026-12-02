'use client';
import { useEffect, useState } from 'react';
interface VisibilityState { key: string; hidden: boolean }
export const useSuggestionVisibility = (userId: string, tripId: string | number) => {
  const key = `vivu:packing-hidden:v1:${userId}:${tripId}`;
  const [state, setState] = useState<VisibilityState>({ key: '', hidden: false });
  useEffect(() => {
    const read = () => {
      let hidden = false;
      try { hidden = window.localStorage.getItem(key) === '1'; } catch { /* In-memory preferences still work. */ }
      setState({ key, hidden });
    };
    read();
    const sync = (event: StorageEvent) => { if (event.key === key || event.key === null) read(); };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key]);
  const setHidden = (hidden: boolean) => {
    try { if (hidden) window.localStorage.setItem(key, '1'); else window.localStorage.removeItem(key); } catch { /* Keep the choice for this visit. */ }
    setState({ key, hidden });
  };
  return { ready: state.key === key, hidden: state.key === key && state.hidden, setHidden };
};
