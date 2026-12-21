'use client';

import type { ReactNode } from 'react';
import { Box, Typography, type SxProps, type Theme } from '@mui/material';
import { SECTION_TITLE_SIZE } from '@/base/theme/layout';

export interface AppSectionHeaderProps {
  title: ReactNode;
  truncateTitle?: boolean;
  count?: number;
  subtitle?: ReactNode;
  actions?: ReactNode;
  stackActionsOnMobile?: boolean;
  sx?: SxProps<Theme>;
}

const AppSectionHeader = ({
  title,
  truncateTitle = false,
  count,
  subtitle,
  actions,
  stackActionsOnMobile = false,
  sx,
}: AppSectionHeaderProps) => (
  <Box
    sx={[
      {
        display: 'flex',
        flexDirection: 'column',
        gap: 0.5,
        minWidth: 0,
        width: '100%',
      },
      ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
    ]}
  >
    <Box
      sx={{
        display: 'flex',
        flexDirection: {
          xs: stackActionsOnMobile ? 'column' : 'row',
          sm: 'row',
        },
        alignItems: {
          xs: stackActionsOnMobile ? 'stretch' : 'center',
          sm: 'center',
        },
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 1,
        minWidth: 0,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          flex: {
            xs: stackActionsOnMobile ? '1 1 auto' : '1 1 160px',
            sm: '1 1 160px',
          },
          minWidth: 0,
        }}
      >
        <Typography
          component="h2"
          noWrap={truncateTitle}
          title={truncateTitle && typeof title === 'string' ? title : undefined}
          sx={{
            fontFamily: 'var(--font-display)',
            fontSize: SECTION_TITLE_SIZE,
            fontWeight: 600,
            minWidth: 0,
            overflowWrap: 'anywhere',
          }}
        >
          {title}
        </Typography>
        {count !== undefined && (
          <Typography
            component="span"
            sx={{
              flexShrink: 0,
              display: 'inline-flex',
              alignItems: 'center',
              lineHeight: 1.4,
              p: 0,
              border: 0,
              bgcolor: 'transparent',
              color: 'text.secondary',
              fontSize: '12px',
              fontWeight: 600,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {count}
          </Typography>
        )}
      </Box>
      {actions && (
        <Box
          sx={{
            display: 'flex',
            flex: '0 1 auto',
            flexWrap: 'wrap',
            maxWidth: '100%',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 1,
            minWidth: 0,
            '& > .MuiButton-root': {
              minWidth: 0,
              maxWidth: '100%',
              whiteSpace: 'normal',
              overflowWrap: 'anywhere',
              width: { xs: stackActionsOnMobile ? '100%' : 'auto', sm: 'auto' },
            },
          }}
        >
          {actions}
        </Box>
      )}
    </Box>
    {subtitle && (
      <Typography
        component="div"
        sx={{
          color: 'text.secondary',
          fontSize: '13px',
          lineHeight: 1.6,
          overflowWrap: 'anywhere',
        }}
      >
        {subtitle}
      </Typography>
    )}
  </Box>
);

export default AppSectionHeader;
