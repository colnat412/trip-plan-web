import { version } from '../../../package.json';

export const APP_NAME = 'Vi Vu';
export const APP_PRIMARY_COLORS = {
  main: '#1047B9', light: '#1A5AD2', dark: '#0A3596', contrastText: '#FFFFFF',
} as const;
export const APP_VERSION = version;
export const APP_THEME_COLORS = { light: '#FFFFFF', dark: '#0F1D33' } as const;
export const APP_LOGO_SRC = '/icon.svg?v=5';
