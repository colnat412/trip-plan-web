'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { Box } from '@mui/material';
import { contentColumn } from '@/base/theme/content-layout';
import { financeStyles } from '@/base/theme/finance';

const FinanceStyleContext = createContext(false);
export const useFinanceStyle = () => useContext(FinanceStyleContext);

interface FinanceStyleProviderProps { children: ReactNode; surface?: boolean; enabled?: boolean }

export default function FinanceStyleProvider({ children, surface = true, enabled = true }: FinanceStyleProviderProps) {
  return (
    <FinanceStyleContext.Provider value={enabled}>
      {surface && enabled ? (
        <Box data-finance-surface sx={(theme) => ({ ...financeStyles(theme, false), ...contentColumn, width: '100%' })}>
          {children}
        </Box>
      ) : children}
    </FinanceStyleContext.Provider>
  );
}
