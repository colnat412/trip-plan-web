'use client';

import React, { useState } from 'react';
import { Avatar, Box, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import UndoRoundedIcon from '@mui/icons-material/UndoRounded';
import { useTranslations } from 'next-intl';

import { AppConfirmDialog, AppEmptyState, AppButton, AppPagination } from '@/base/components/ui';
import { formatCurrency, getUserInitials } from '@/base/utils';
import { useUserContext } from '@/features/user/context/UserContext';
import type { Settlement, SettlementAction, SettlementPagination } from '../types';
import SettlementStatusChip from './SettlementStatusChip';
import SettlementListRow from './SettlementListRow';
import { settlementListStyles as listStyles } from './settlement-row.styles';

export interface SettlementHistoryTableProps {
  settlements: Settlement[];
  pagination: SettlementPagination;
  onPageChange: (page: number) => void;
  onRespond?: (settlement: Settlement, action: SettlementAction) => void;
  busy?: boolean;
  canDelete?: (settlement: Settlement) => boolean;
  onDelete?: (settlement: Settlement) => void;
}

const SettlementHistoryTable = ({
  settlements, pagination, onPageChange,
  canDelete,
  onDelete,
  onRespond, busy = false,
}: SettlementHistoryTableProps) => {
  const t = useTranslations('settlement');
  const { user } = useUserContext();
  const personName = (id: string, name: string | null, inSentence = false) =>
    user?.id != null && String(user.id) === String(id) ? t(inSentence ? 'youInSentence' : 'you') : name || '—';
  const [selectedSettlement, setSelectedSettlement] =
    useState<Settlement | null>(null);

  const visibleSettlements = settlements;
  const statusChip = (item: Settlement) => <SettlementStatusChip status={item.status} />;
  const cancelAction = (item: Settlement) => item.status === 'PENDING' && onDelete && canDelete?.(item) ? (
    <Tooltip title={t('actions.cancelPayment')}>
      <span>
        <IconButton data-liquid-skip aria-label={t('actions.cancelPayment')} disabled={busy}
          onClick={() => setSelectedSettlement(item)}
          sx={{ width: 44, height: 44, p: 0, flexShrink: 0, color: 'text.secondary',
            borderRadius: 'var(--app-radius-control)', bgcolor: 'transparent',
            '&:hover': { bgcolor: 'transparent', '& > span': { bgcolor: 'action.selected' } },
          }}>
          <Box component="span" aria-hidden="true" sx={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 28, height: 28, borderRadius: 'var(--app-radius-small)', bgcolor: 'action.hover',
          }}>
            <UndoRoundedIcon sx={{ fontSize: 16 }} />
          </Box>
        </IconButton>
      </span>
    </Tooltip>
  ) : null;
  const actions = (item: Settlement) => {
    const canApprove = item.status === 'PENDING' && onRespond && String(user?.id) === item.confirmationUserId;
    const canCancelDeletion = item.status === 'DELETE_PENDING' && onRespond && String(user?.id) === item.createdBy;
    if (!canApprove && !canCancelDeletion) return null;
    return <Stack direction="row" useFlexGap spacing={1.25} sx={{
      flexWrap: 'wrap', justifyContent: 'flex-start', alignItems: 'center', minWidth: 0, py: 0.75,
      '& > .MuiButton-root': {
        flex: '0 0 auto', minWidth: 0, minHeight: 32, px: 1, py: 0.5, fontSize: 11,
        position: 'relative',
        // Keep the visible button compact with a 44px vertical hit area.
        '&::after': { content: '\"\"', position: 'absolute', insetInline: 0, top: -6, bottom: -6 },
      },
    }}>
      {canApprove && onRespond && <>
        <AppButton intent="primary" size="small" wrapLabel disabled={busy} onClick={() => onRespond(item, 'APPROVE')}>{t('actions.approve')}</AppButton>
        <AppButton intent="danger" size="small" wrapLabel disabled={busy} onClick={() => onRespond(item, 'REJECT')}>{t('actions.reject')}</AppButton>
      </>}
      {canCancelDeletion && onRespond && <AppButton intent="secondary" size="small" wrapLabel disabled={busy}
        onClick={() => onRespond(item, 'CANCEL')}>{t('actions.cancelDeletion')}</AppButton>}
    </Stack>;
  };

  if (settlements.length === 0) {
    return <AppEmptyState title={t('historyEmpty')} />;
  }

  return (
    <>
        <Box role="list" sx={listStyles.container}>
          {visibleSettlements.map((settlement) => {
            const title = `${personName(settlement.payerId, settlement.payerName)} → ${personName(settlement.payeeId, settlement.payeeName)}`;
            const rowActions = actions(settlement);
            return (
              <SettlementListRow
                key={settlement.id}
                avatar={<Avatar src={settlement.payerAvatarUrl || undefined} sx={listStyles.avatar}>{getUserInitials(settlement.payerName || '')}</Avatar>}
                title={title}
                status={statusChip(settlement)}
                action={cancelAction(settlement)}
                amount={formatCurrency(settlement.amount, settlement.currency)}
              >
                {(settlement.note || rowActions) && <>
                  {settlement.note && <Typography sx={listStyles.secondary}>{settlement.note}</Typography>}
                  {rowActions}
                </>}
              </SettlementListRow>
            );
          })}
        </Box>

      {pagination.totalPages > 1 && <AppPagination size="small" page={pagination.page + 1} count={pagination.totalPages} onChange={(_, value) => onPageChange(value - 1)} />}

      {selectedSettlement && (
        <AppConfirmDialog
          open={Boolean(selectedSettlement)}
          loading={busy}
          title={t('deleteConfirm.title')}
          description={t.rich('deleteConfirm.desc', {
            amount: formatCurrency(selectedSettlement.amount, selectedSettlement.currency),
            payer: personName(selectedSettlement.payerId, selectedSettlement.payerName, true),
            payee: personName(selectedSettlement.payeeId, selectedSettlement.payeeName, true),
            subject: (chunks) => <strong>{chunks}</strong>,
          })}
          confirmText={t('deleteConfirm.confirmBtn')}
          cancelText={t('deleteConfirm.cancelBtn')}
          intent="danger"
          onConfirm={() => {
            if (!busy && selectedSettlement?.status === 'PENDING' && canDelete?.(selectedSettlement) && onDelete) {
              onDelete(selectedSettlement);
            }
            setSelectedSettlement(null);
          }}
          onClose={() => setSelectedSettlement(null)}
        />
      )}
    </>
  );
};

export default SettlementHistoryTable;
