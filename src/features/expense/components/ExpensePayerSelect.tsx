'use client';

import { Avatar } from '@mui/material';
import { compactDropdownMenuProps } from '@/base/theme/dropdown-select';
import { useTranslations } from 'next-intl';
import AppSelect, { type AppSelectProps } from '@/base/components/ui/AppSelect';
import { useUserContext } from '@/features/user/context/UserContext';
import type { SplitMember } from './SplitAllocationSection';

interface ExpensePayerSelectProps extends Pick<AppSelectProps, 'value' | 'onChange' | 'disabled' | 'error' | 'helperText'> {
  members: SplitMember[];
}

const ExpensePayerSelect = ({ members, ...props }: ExpensePayerSelectProps) => {
  const t = useTranslations('expense.form');
  const { user } = useUserContext();
  const options = members.map((member) => {
    const name = member.name || member.email || String(member.userId);
    return {
      value: member.userId,
      label: user?.id != null && String(user.id) === String(member.userId) ? `${name} (${t('you')})` : name,
      icon: <Avatar src={member.avatarUrl || undefined} alt="" sx={{ width: 28, height: 28, fontSize: 12 }}>{name.slice(0, 1)}</Avatar>,
    };
  });

  return (
    <AppSelect
      {...props}
      label={t('payerLabel')}
      required
      size="small"
      autoWidth
      mobilePresentation="dropdown"
      showSelectedCheck
      options={options}
      renderValue={(value) => options.find((option) => String(option.value) === String(value))?.label || ''}
      MenuProps={compactDropdownMenuProps}
    />
  );
};

export default ExpensePayerSelect;
