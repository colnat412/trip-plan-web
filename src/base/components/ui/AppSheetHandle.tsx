'use client';

import type { RefObject } from 'react';
import { Box, ButtonBase } from '@mui/material';
import useSheetDrag from '@/base/hooks/use-sheet-drag';

interface AppSheetHandleProps {
  targetRef: RefObject<HTMLElement | null>;
  onDismiss: () => unknown;
  onExpand?: () => unknown;
  onActivate?: () => unknown;
  label: string;
  disabled?: boolean;
  expanded?: boolean;
}

const AppSheetHandle = ({ targetRef, onDismiss, onExpand, onActivate, label, disabled, expanded }: AppSheetHandleProps) => {
  const drag = useSheetDrag({ targetRef, onDismiss, onExpand, onActivate, disabled });
  return <ButtonBase {...drag} aria-label={label} aria-expanded={expanded} disabled={disabled}
    data-pull-refresh-ignore
    sx={{ display: 'flex', width: '100%', minHeight: 44, flexShrink: 0, touchAction: 'none',
      cursor: disabled ? 'default' : 'grab', '&:active': { cursor: 'grabbing' },
      '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 } }}>
    <Box aria-hidden="true" sx={{ width: 36, height: 4, borderRadius: 'var(--app-radius-pill)', bgcolor: 'text.disabled' }} />
  </ButtonBase>;
};

export default AppSheetHandle;
