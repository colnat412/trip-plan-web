'use client';

import { Box, Card, CardProps } from '@mui/material';

import type { Theme } from '@mui/material/styles';
import type { SxProps } from '@mui/system';
import type { ReactNode } from 'react';
import { glassSurface } from '@/base/theme/surfaces';
import { interactionTransition } from '@/base/theme/interactions';
import { useFinanceStyle } from '@/base/providers/FinanceStyleProvider';

export type AppCardVariant =
  | 'elevated'
  | 'primary'
  | 'transparent'
  | 'outlined'
  | 'flat'
  | 'danger';



function getCardStyles(
  variant: AppCardVariant,
  interactive: boolean,
  hasIcon: boolean,
  layout: 'default' | 'row' = 'default',
): SxProps<Theme> {
  return (theme) => {
    const palette = theme.vars?.palette ?? theme.palette;
    const variantStyles = {
      elevated: {
        ...glassSurface(theme),
        color: palette.text.primary,
      },

      primary: {
        color: palette.text.primary,
        backgroundColor: `color-mix(in srgb, ${palette.primary.main} 7%, ${palette.background.paper})`,
        border: `1px solid color-mix(in srgb, ${palette.primary.main} 20%, ${palette.divider})`,
        boxShadow: 'none',
      },

      danger: {
        color: palette.error.dark,
        backgroundColor: `color-mix(in srgb, ${palette.error.main} 8%, ${palette.background.paper})`,
        border: `1px solid color-mix(in srgb, ${palette.error.main} 22%, ${palette.divider})`,
        boxShadow: 'none',
        ...theme.applyStyles('dark', { color: palette.error.light }),
      },

      transparent: {
        color: 'inherit',
        backgroundColor: 'transparent',
        border: 'none',
        boxShadow: 'none',
      },

      outlined: {
        ...glassSurface(theme),
        boxShadow: 'none',
      },

      flat: {
        backgroundColor: `color-mix(in srgb, ${palette.primary.light} 8%, transparent)`,
        border: 'none',
        boxShadow: 'none',
      },
    };

    return {
      ...(layout === 'row'
        ? {
            display: 'grid',
            gridTemplateColumns: hasIcon
              ? 'auto minmax(0, 1fr)'
              : 'minmax(0, 1fr)',
            alignItems: 'center',
            columnGap: 2,
          }
        : hasIcon
          ? {
              display: 'flex',
              alignItems: 'center',
              gap: 2,
            }
          : {
              display: 'block',
            }),
      padding: {
        xs: '12px 16px',
        sm: '14px 20px',
      },
      borderRadius: 'var(--app-radius-card)',
      overflow: 'hidden',
      cursor: 'default',
      ...interactionTransition(theme, ['background-color', 'border-color', 'box-shadow']),

      ...variantStyles[variant],

      ...(interactive && {
        cursor: 'pointer',
        '@media (hover: hover) and (pointer: fine)': {
          '&:hover': {
            borderColor: palette.primary.main,
            backgroundImage: `linear-gradient(color-mix(in srgb, ${palette.primary.main} 3%, transparent), color-mix(in srgb, ${palette.primary.main} 3%, transparent))`,
            boxShadow: `0 4px 16px color-mix(in srgb, ${palette.common.black} 6%, transparent)`,
          },
        },
        '&:active': {
          borderColor: palette.primary.main,
          boxShadow: 'none',
        },

        '&:focus-visible': {
          outline: `2px solid ${palette.primary.main}`,
          outlineOffset: 2,
        },
      }),
    };
  };
}

export interface AppCardProps extends Omit<CardProps, 'variant'> {
  variant?: AppCardVariant;
  interactive?: boolean;
  icon?: ReactNode;
  iconSize?: number | string;
  contentSx?: SxProps<Theme>;
  layout?: 'default' | 'row';
}

const AppCard = ({
  children,
  variant = 'elevated',
  interactive = false,
  icon,
  iconSize = 16,
  contentSx,
  layout = 'default',
  sx,
  ...cardProps
}: AppCardProps) => {
  const finance = useFinanceStyle();
  const resolvedIconSize =
    typeof iconSize === 'number' ? `${iconSize}px` : iconSize;

  return (
    <Card
      {...cardProps}
      // Finance owns its solid card surface; do not opt it into Liquid CSS.
      data-liquid-card={finance ? undefined : variant}
      sx={[
        getCardStyles(variant, interactive, Boolean(icon), layout),
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {icon && (
        <Box
          component="span"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            width: resolvedIconSize,
            height: resolvedIconSize,
            fontSize: resolvedIconSize,
            color: 'inherit',
            '& svg': {
              width: resolvedIconSize,
              height: resolvedIconSize,
              fontSize: 'inherit',
            },
          }}
        >
          {icon}
        </Box>
      )}

      <Box
        sx={[
          layout === 'row'
            ? {
                display: 'grid',
                gridTemplateColumns: {
                  xs: 'minmax(0, 1fr)',
                  md: 'minmax(0, 2fr) repeat(3, minmax(0, 1fr)) 120px',
                },
                alignItems: 'center',
                columnGap: 2,
                rowGap: 1.5,
                minWidth: 0,
              }
            : {
                display: 'block',
                width: '100%',
                minWidth: 0,
              },
          ...(Array.isArray(contentSx)
            ? contentSx
            : contentSx
              ? [contentSx]
              : []),
        ]}
      >
        {children}
      </Box>
    </Card>
  );
};

export default AppCard;
