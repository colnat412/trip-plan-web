export type MascotMood = 'welcome' | 'success' | 'warning' | 'error' | 'not_found' | 'empty_data' | 'loading' | 'forbidden' | 'processing' | 'maintenance' | 'celebration' | 'offline' | 'thinking' | 'sad' | 'finish' | 'walk_01' | 'walk_02' | 'run' | 'sleep' | 'surprised';

interface MascotAnimation {
  action: string;
  duration: number;
}

/** Each asset contains six articulated poses, ordered from left to right. */
export const MASCOT_ANIMATIONS: Record<MascotMood, MascotAnimation> = {
  loading: { action: 'typing', duration: 1000 },
  processing: { action: 'typing', duration: 1000 },
  welcome: { action: 'wave', duration: 1400 },
  thinking: { action: 'think', duration: 2200 },
  success: { action: 'clap', duration: 1200 },
  celebration: { action: 'clap', duration: 1000 },
  finish: { action: 'clap', duration: 1400 },
  warning: { action: 'caution', duration: 1800 },
  forbidden: { action: 'caution', duration: 2200 },
  surprised: { action: 'caution', duration: 1400 },
  not_found: { action: 'search', duration: 2200 },
  empty_data: { action: 'search', duration: 2400 },
  maintenance: { action: 'repair', duration: 1400 },
  error: { action: 'sad', duration: 2400 },
  sad: { action: 'sad', duration: 2800 },
  offline: { action: 'phone', duration: 2200 },
  walk_01: { action: 'walk', duration: 900 },
  walk_02: { action: 'walk', duration: 1100 },
  run: { action: 'run', duration: 700 },
  sleep: { action: 'sleep', duration: 3600 },
};
