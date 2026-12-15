'use client';

import type { ReactNode } from 'react';
import { Box, Portal, Tooltip } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import AppButton from './AppButton';
import { useFinanceStyle } from '@/base/providers/FinanceStyleProvider';
import { useMobileHeader } from '@/base/providers/AppMobileHeaderProvider';
import { useAppNavigation } from '@/base/providers/AppNavigationProvider';

export interface AppFloatingActionButtonProps {
  label: string;
  onClick: () => void;
  icon?: ReactNode;
  disabled?: boolean;
}

const AppFloatingActionButton = ({
  label,
  onClick,
  disabled = false,
  icon = <AddRoundedIcon />,
}: AppFloatingActionButtonProps) => {
  const finance = useFinanceStyle();
  const header = useMobileHeader();
  const { isNavigating } = useAppNavigation();
  const docked = header?.dockActionEnabled === true;
  const action = (
    <Tooltip title={label}>
      <AppButton
        intent="primary"
        data-liquid-surface="fab"
        round
        onClick={() => {
          if (disabled || isNavigating) return;
          onClick();
        }}
        disabled={!docked && disabled}
        aria-disabled={docked && disabled ? true : undefined}
        aria-label={label}
        sx={{
          minWidth: 56,
          minHeight: 56,
          px: { xs: 0, sm: docked || finance ? 0 : 2 },
          width: docked || finance ? 56 : undefined,
          gap: docked || finance ? 0 : 1,
          boxShadow: docked ? 'none' : 1,
          '& .MuiSvgIcon-root': { fontSize: 26, flexShrink: 0 },
        }}
      >
        {icon}
        {!docked && !finance && <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
          {label}
        </Box>}
      </AppButton>
    </Tooltip>
  );
  if (docked) return !isNavigating && header.dockActionContainer
    ? <Portal container={header.dockActionContainer}>{action}</Portal> : null;
  return <Box sx={(theme) => ({
    position: 'fixed',
    right: 'max(16px, env(safe-area-inset-right, 0px))',
    bottom: 'calc(var(--app-bottom-navigation-space, env(safe-area-inset-bottom, 0px)) + 16px)',
    zIndex: theme.zIndex.appBar + 1,
  })}>{action}</Box>;
};

export default AppFloatingActionButton;
