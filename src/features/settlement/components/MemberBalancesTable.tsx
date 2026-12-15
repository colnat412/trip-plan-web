'use client';

import React from 'react';
import { Avatar, Box, Stack } from '@mui/material';
import { useTranslations } from 'next-intl';

import { AppCard, AppEmptyState, AppFilterChipGroup, AppSectionHeader, AppStatusChip, AppPagination } from '@/base/components/ui';
import { formatCurrency, getUserInitials } from '@/base/utils';
import { useUserContext } from '@/features/user/context/UserContext';
import type { BalanceStatus, MemberBalance, MemberBalanceFilter, SettlementPagination } from '../types';
import { settlementListStyles as listStyles } from './settlement-row.styles';
import SettlementListRow from './SettlementListRow';
import { compactFilterChipSx } from '@/base/theme/control-density';

export interface MemberBalancesTableProps {
  memberBalances: MemberBalance[];
  currency: string;
  balanceFilter: MemberBalanceFilter;
  onFilterChange: (value: MemberBalanceFilter) => void;
  pagination: SettlementPagination;
  onPageChange: (page: number) => void;
}

const MemberBalancesTable = ({
  memberBalances,
  currency, balanceFilter, onFilterChange, pagination, onPageChange,
}: MemberBalancesTableProps) => {
  const t = useTranslations('settlement');
  const { user } = useUserContext();
  const visibleMembers = memberBalances;

  return (
    <AppCard component="section" sx={{ p: { xs: '12px 8px', sm: 2 }, minWidth: 0, width: '100%' }}>
    <Stack spacing={0.75} sx={{ width: '100%', minWidth: 0 }}>
      <AppSectionHeader title={t('memberBalancesTitle')} count={pagination.totalElements} />
      <Box role="group" aria-label={t('balanceFilters.label')} sx={{ minWidth: 0 }}>
        <AppFilterChipGroup<BalanceStatus | 'ALL'>
          compact
          chipSx={compactFilterChipSx}
          sx={{ py: 0.75 }}
          showAll={false}
          allValue="ALL"
          value={balanceFilter}
          onChange={onFilterChange}
          options={[
            { value: 'ALL', label: t('balanceFilters.all') },
            { value: 'OWES', label: t('balanceFilters.owes') },
            { value: 'OWED', label: t('balanceFilters.owed') },
          ]}
        />
      </Box>
      <AppCard variant="outlined" sx={listStyles.card}>
        {visibleMembers.length === 0 ? (
          <Box sx={{ p: 2.5 }}>
            <AppEmptyState title={t('balanceFilters.empty')} compact />
          </Box>
        ) : (
          <Box role="list">
            {visibleMembers.map((member) => {
              const isYou = user?.id != null && String(user.id) === String(member.userId);
              const name = member.name || t('defaultMember');
              const status = t(member.status === 'OWED' ? 'statusOwed' : member.status === 'OWES' ? 'statusOwes' : 'statusSettled');
              return (
                <SettlementListRow
                  key={member.userId}
                  avatar={<Avatar src={member.avatarUrl || undefined} sx={listStyles.avatar}>{getUserInitials(name)}</Avatar>}
                  title={name + (isYou ? ' (' + t('you') + ')' : '')}
                  amount={formatCurrency(Math.abs(member.netBalance), currency)}
                  status={<AppStatusChip tone={member.status === 'OWED' ? 'success' : member.status === 'OWES' ? 'error' : 'neutral'} label={status} />}
                />
              );
            })}
          </Box>
        )}
      </AppCard>
      {pagination.totalPages > 1 && <AppPagination size="small" page={pagination.page + 1} count={pagination.totalPages} onChange={(_, value) => onPageChange(value - 1)} />}
    </Stack>
    </AppCard>
  );
};

export default MemberBalancesTable;
