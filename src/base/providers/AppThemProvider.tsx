"use client";

import { ReactNode, useEffect } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { useColorScheme } from "@mui/material/styles";
import AppToastProvider from "./AppToastProvider";
import appTheme from "../theme/theme";
import { APP_THEME_COLORS } from '@/base/constants/brand';
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";

interface AppThemeProviderProps {
  children: ReactNode;
}

// Match browser chrome to the user's selected app theme, including manual overrides.
const AppBrowserThemeColor = () => {
  const { mode, systemMode } = useColorScheme();
  const resolvedMode = mode === 'system' ? systemMode : mode;
  useEffect(() => {
    if (resolvedMode !== 'light' && resolvedMode !== 'dark') return;
    const color = APP_THEME_COLORS[resolvedMode];
    document.querySelectorAll('meta[name="theme-color"]').forEach(meta => {
      meta.setAttribute('content', color);
    });
  }, [resolvedMode]);
  return null;
};

const AppThemeProvider = ({ children }: AppThemeProviderProps) => {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ThemeProvider theme={appTheme} defaultMode="light">
        <AppBrowserThemeColor />
        <CssBaseline />
        <AppToastProvider>{children}</AppToastProvider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
};

export default AppThemeProvider;
