'use client';

import { useState } from 'react';
import { Stack, Typography, type SelectChangeEvent } from '@mui/material';
import { useTranslations } from 'next-intl';
import PeopleOutlineRoundedIcon from '@mui/icons-material/PeopleOutlineRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';

import AppDialog from '@/base/components/ui/AppDialog';
import AppSelect, {
  type AppSelectOption,
} from '@/base/components/ui/AppSelect';
import AppButton from '@/base/components/ui/AppButton';
import type { TripMember, TripMemberRole } from '../../types/member.types';

interface EditMemberRoleDialogProps {
  open: boolean;
  onClose: () => void;
  member: TripMember | null;
  currentUserRole?: TripMemberRole;
  onSubmit: (role: TripMemberRole) => void;
  isSubmitting: boolean;
}

const EditMemberRoleDialog = ({
  open,
  onClose,
  member,
  currentUserRole = 'MEMBER',
  onSubmit,
  isSubmitting,
}: EditMemberRoleDialogProps) => {
  const t = useTranslations('members');
  const [selectedRole, setSelectedRole] = useState<TripMemberRole>(
    member?.role === 'OWNER' ? 'VICE' : (member?.role ?? 'MEMBER'),
  );

  if (!member) return null;

  const isOwner = currentUserRole === 'OWNER';

  const roleOptions: AppSelectOption[] = [
    ...(isOwner
      ? [
          {
            value: 'VICE',
            label: t('roles.VICE'),
            icon: (
              <SecurityRoundedIcon
                sx={{ fontSize: '18px', color: 'secondary.main' }}
              />
            ),
          },
        ]
      : []),
    {
      value: 'MEMBER',
      label: t('roles.MEMBER'),
      icon: (
        <PeopleOutlineRoundedIcon sx={{ fontSize: '18px', color: 'success.main' }} />
      ),
    },
  ];

  const handleSave = () => {
    onSubmit(selectedRole);
  };

  return (
    <AppDialog
      mobilePresentation="sheet"
      open={open}
      onClose={onClose}
      closeDisabled={isSubmitting}
      title={t('actions.changeRole')}
      maxWidth="xs"
      paperSx={{
        '& .MuiDialogActions-root .MuiButton-root[data-dialog-action]': {
          width: 'auto',
          flex: { xs: '1 1 0', sm: '0 0 auto' },
          ml: 0,
        },
      }}
      actions={
        <>
          <AppButton
            data-dialog-action="cancel"
            intent="secondary"
            onClick={onClose}
            disabled={isSubmitting}
          >
            {t('cancel')}
          </AppButton>
          <AppButton
            data-dialog-action="primary"
            intent="primary"
            onClick={handleSave}
            loading={isSubmitting}
          >
            {t('saveChanges')}
          </AppButton>
        </>
      }
    >
      <Stack spacing={2} sx={{ minWidth: 0 }}>
        <Stack spacing={0.5}>
          <Typography
            sx={{ fontWeight: 600, fontSize: 14, color: 'text.primary', overflowWrap: 'anywhere' }}
          >
            {member.name}
          </Typography>
          <Typography sx={{ fontSize: 12, color: 'text.secondary', overflowWrap: 'anywhere' }}>
            {member.email}
          </Typography>
        </Stack>

        <AppSelect
          mobilePresentation="dropdown"
          label={t('roleLabel')}
          value={selectedRole}
          options={roleOptions}
          helperText={t(`roleDescriptions.${selectedRole}`)}
          onChange={(e: SelectChangeEvent<unknown>) =>
            setSelectedRole(e.target.value as TripMemberRole)
          }
          disabled={isSubmitting}
        />

      </Stack>
    </AppDialog>
  );
};

export default EditMemberRoleDialog;
