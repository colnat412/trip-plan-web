'use client';

import React from 'react';
import { contentColumn } from '@/base/theme/content-layout';
import { PAGE_GUTTERS, PAGE_SPACING } from '@/base/theme/layout';
import { Box, type SxProps, type Theme } from '@mui/material';

export interface AppPageContainerProps {
  children: React.ReactNode;
  sx?: SxProps<Theme>;
  spacing?: number;
  floatingAction?: React.ReactNode;
  embedded?: boolean;
}

const AppPageContainer = ({
  children,
  sx,
  spacing,
  floatingAction,
  embedded = false,
}: AppPageContainerProps) => {
  return (
    <Box
      sx={{
        ...contentColumn,
        width: '100%',
        // The shell/section owns the canvas; nested containers stay transparent.
        bgcolor: 'transparent',
        p: PAGE_GUTTERS,
        pb: (theme) => ({
          xs: `calc(${theme.spacing(PAGE_GUTTERS.xs)} + var(--app-bottom-navigation-space, 0px) + var(--app-floating-action-space, 0px)${floatingAction ? ' + 72px' : ''})`,
          sm: `calc(${theme.spacing(PAGE_GUTTERS.sm)} + var(--app-bottom-navigation-space, 0px) + var(--app-floating-action-space, 0px)${floatingAction ? ' + 72px' : ''})`,
          lg: `calc(${theme.spacing(PAGE_GUTTERS.lg)} + var(--app-bottom-navigation-space, 0px) + var(--app-floating-action-space, 0px)${floatingAction ? ' + 72px' : ''})`,
        }),
        display: 'flex',
        flexDirection: 'column',
        gap: spacing === undefined ? PAGE_SPACING : { xs: Math.min(spacing, PAGE_SPACING.xs), sm: spacing },
        '&:has(> [data-page-error]:only-child)': {
          justifyContent: 'center',
          alignItems: 'center',
          flex: 1,
        },
        ...(embedded && {
          p: 0,
          // 56px action + 16px bottom offset + 16px clearance, including safe area/navigation.
          pb: floatingAction ? 'calc(88px + var(--app-bottom-navigation-space, 0px))' : 0,
          minHeight: 0,
          flex: 1,
          bgcolor: 'transparent',
        }),
        ...sx,
      }}
    >
      {children}
      {floatingAction}
    </Box>
  );
};

export default AppPageContainer;
