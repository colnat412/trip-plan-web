'use client';

import { Avatar, IconButton, Tooltip } from '@mui/material';
import PaymentRoundedIcon from '@mui/icons-material/PaymentRounded';
import { useLocale, useTranslations } from 'next-intl';
import { formatCurrency, getUserInitials } from '@/base/utils';
import { useUserContext } from '@/features/user/context/UserContext';
import type { SuggestedSettlement } from '../types';
import SettlementStatusChip from './SettlementStatusChip';
import { settlementListStyles as listStyles } from './settlement-row.styles';
import SettlementListRow from './SettlementListRow';

export interface SuggestedSettlementCardProps {
  settlement: SuggestedSettlement;
  pending?: boolean;
  onSettle?: (settlement: SuggestedSettlement) => void;
}

const SuggestedSettlementCard = ({ settlement, onSettle, pending = false }: SuggestedSettlementCardProps) => {
  const t = useTranslations('settlement');
  const locale = useLocale();
  const { user } = useUserContext();
  const isPayer = user?.id != null && String(user.id) === String(settlement.fromUserId);
  const isRecipient = user?.id != null && String(user.id) === String(settlement.toUserId);
  const payerName = isPayer ? t('you') : settlement.fromUserName;
  const recipientName = isRecipient ? t('you') : settlement.toUserName;
  const actionLabel = `${t('settleBtn')}: ${payerName} → ${recipientName}`;

  return (
    <SettlementListRow
      inlineDetails
      avatar={<Avatar sx={listStyles.avatar}>{getUserInitials(settlement.fromUserName)}</Avatar>}
      title={`${payerName} → ${recipientName}`}
      amount={formatCurrency(settlement.amount, settlement.currency, locale)}
      status={pending ? <SettlementStatusChip status="PENDING" compact /> : undefined}
    >
      {onSettle && (
        <Tooltip title={t('settleBtn')}>
          <IconButton data-liquid-skip aria-label={actionLabel} onClick={() => onSettle(settlement)}
            sx={{ width: 44, height: 44, flexShrink: 0, color: 'primary.main', borderRadius: 'var(--app-radius-control)',
              bgcolor: 'transparent', boxShadow: 'none',
            }}>
            <PaymentRoundedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
    </SettlementListRow>
  );
};

export default SuggestedSettlementCard;
