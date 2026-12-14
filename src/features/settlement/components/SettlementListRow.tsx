'use client';

import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import { settlementListStyles as styles } from './settlement-row.styles';

interface SettlementListRowProps {
  avatar: ReactNode;
  title: string;
  amount: string;
  status?: ReactNode;
  action?: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
}

const SettlementListRow = ({ avatar, title, amount, status, action, subtitle, children }: SettlementListRowProps) => (
  <Box role="listitem" sx={styles.item}>
    <Box sx={{ ...styles.row, ...(action && { py: 0 }) }}>
      {avatar}
      <Box sx={styles.identity}>
        <Typography sx={styles.name}>{title}</Typography>
        {subtitle && <Box sx={styles.secondary}>{subtitle}</Box>}
      </Box>
      <Box sx={{ ...styles.trailing, ...(action && { flexWrap: 'nowrap', maxWidth: '70%' }) }}>
        {status}
        {action}
        <Typography sx={styles.amount}>{amount}</Typography>
      </Box>
    </Box>
    {children && <Box sx={styles.details}>{children}</Box>}
  </Box>
);

export default SettlementListRow;
