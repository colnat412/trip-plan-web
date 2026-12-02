import type { Metadata } from 'next';
import { APP_NAME } from '@/base/constants/brand';
import { MASCOT_ANIMATIONS } from '@/base/constants/mascot';
import { cookies } from 'next/headers';
import { Manrope } from 'next/font/google';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale } from 'next-intl/server';

import { AppShell } from '@/base/components/layout';
import {
  AUTH_COOKIE_NAMES,
  PUBLIC_AUTH_PATHS,
  PUBLIC_PATHS,
} from '@/base/constants';
import AppThemeProvider from '@/base/providers/AppThemProvider';
import AppInstallListener from '@/base/components/pwa/AppInstallListener';
import AppStartupHost from '@/base/components/layout/AppStartupHost';
import AppNavigationProvider from '@/base/providers/AppNavigationProvider';

import './globals.css';

const manrope = Manrope({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  applicationName: APP_NAME,
  title: APP_NAME,
  appleWebApp: {
    title: APP_NAME,
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
  },
};

export const viewport: import('next').Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

// add path name to hide sidebar here
const sidebarDisabledPaths: readonly string[] = [
  ...PUBLIC_AUTH_PATHS,
  ...PUBLIC_PATHS,
  '/print',
];

interface RootLayoutProps { children: React.ReactNode }

const RootLayout = async ({ children }: RootLayoutProps) => {
  const locale = await getLocale();
  const cookieStore = await cookies();
  const hasSession = AUTH_COOKIE_NAMES.some((name) =>
    Boolean(cookieStore.get(name)?.value),
  );

  return (
    <html lang={locale} suppressHydrationWarning className={manrope.variable}>
      <head>
        <link rel="preload" as="image" href={`/mascot/animated/${MASCOT_ANIMATIONS.loading.action}.webp`} />
      </head>
      <body>
        <InitColorSchemeScript attribute="data" defaultMode="light" />
        <AppInstallListener />
        <NextIntlClientProvider>
          <AppThemeProvider>
            <AppStartupHost />
            <AppNavigationProvider>
              <AppShell
                sidebarDisabledPaths={sidebarDisabledPaths}
                hasSession={hasSession}
              >
                {children}
              </AppShell>
            </AppNavigationProvider>
          </AppThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default RootLayout;
