import type { Metadata } from 'next';
import { APP_NAME, APP_THEME_COLORS, APP_LOGO_SRC } from '@/base/constants/brand';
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
import AppUpdateListener from '@/base/components/pwa/AppUpdateListener';
import AppStartupHost from '@/base/components/layout/AppStartupHost';
import AppNavigationProvider from '@/base/providers/AppNavigationProvider';

import './globals.css';
import '@zakisheriff/liquid-glass/styles.css';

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
      { url: APP_LOGO_SRC, type: 'image/svg+xml' },
      { url: '/favicon.ico?v=5', sizes: 'any' },
    ],
    apple: [{ url: '/apple-icon.png?v=5', sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport: import('next').Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: APP_THEME_COLORS.light },
    { media: '(prefers-color-scheme: dark)', color: APP_THEME_COLORS.dark },
  ],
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
      <body>
        <InitColorSchemeScript attribute="data" defaultMode="light" />
        <AppInstallListener />
        <NextIntlClientProvider>
          <AppThemeProvider>
            <AppUpdateListener />
            <AppStartupHost>
              <AppNavigationProvider>
                <AppShell
                  sidebarDisabledPaths={sidebarDisabledPaths}
                  hasSession={hasSession}
                >
                  {children}
                </AppShell>
              </AppNavigationProvider>
            </AppStartupHost>
          </AppThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default RootLayout;
