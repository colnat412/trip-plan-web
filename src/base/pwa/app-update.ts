/** Revalidate suspended mobile/PWA documents against the currently deployed build. */
export function listenForAppUpdate(version: string, onDeferredUpdate: () => void) {
  let dirty = false;
  let stopped = false;
  let changed = false;
  let inFlight = false;
  let lastCheck = -Infinity;
  let controller: AbortController | undefined;
  const markDirty = () => { dirty = true; };
  const check = async () => {
    if (stopped || changed || inFlight || document.visibilityState !== 'visible' || Date.now() - lastCheck < 10_000) return;
    inFlight = true;
    lastCheck = Date.now();
    controller = new AbortController();
    const timeout = window.setTimeout(() => controller?.abort(), 8_000);
    try {
      const response = await fetch(`/api/app-version?t=${Date.now()}`, {
        cache: 'no-store', credentials: 'same-origin', signal: controller.signal,
      });
      if (!response.ok) return;
      const data: unknown = await response.json();
      if (stopped || !data || typeof data !== 'object' || !('version' in data) ||
        typeof data.version !== 'string' || !data.version || data.version === version) return;
      if (document.visibilityState !== 'visible') return;
      changed = true;
      const editing = document.activeElement?.matches('input, textarea, select, [contenteditable="true"]');
      if (dirty || editing || document.querySelector('[role="dialog"], [aria-modal="true"]')) {
        onDeferredUpdate();
      } else {
        window.location.reload();
      }
    } catch {
      // Offline and failed checks keep the current app usable; retry on the next resume.
    } finally {
      window.clearTimeout(timeout);
      inFlight = false;
    }
  };
  document.addEventListener('input', markDirty, true);
  document.addEventListener('change', markDirty, true);
  document.addEventListener('visibilitychange', check);
  window.addEventListener('pageshow', check);
  window.addEventListener('online', check);
  void check();
  return () => {
    stopped = true;
    controller?.abort();
    document.removeEventListener('input', markDirty, true);
    document.removeEventListener('change', markDirty, true);
    document.removeEventListener('visibilitychange', check);
    window.removeEventListener('pageshow', check);
    window.removeEventListener('online', check);
  };
}
