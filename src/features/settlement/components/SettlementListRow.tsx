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
  inlineDetails?: boolean;
}

const SettlementListRow = ({ avatar, title, amount, status, action, subtitle, children, inlineDetails = false }: SettlementListRowProps) => (
  <Box role="listitem" sx={{ ...styles.item, ...(inlineDetails && { display: 'flex', alignItems: 'center', gap: 1 }) }}>
    <Box sx={{ ...styles.row, ...(action && { py: 0 }), ...(inlineDetails && { flex: '1 1 0', width: 'auto' }) }}>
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
    {children && <Box sx={{ ...styles.details, ...(inlineDetails && { flexShrink: 0, pb: 0 }) }}>{children}</Box>}
  </Box>
);

export default SettlementListRow;
