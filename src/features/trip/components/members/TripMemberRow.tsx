'use client';

import { Avatar, Box, Chip, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import AppEditIcon from '@/base/components/ui/AppEditIcon';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';

import { AppButton } from '@/base/components/ui';
import AppActionMenu, {
  type AppActionMenuItem,
} from '@/base/components/ui/AppActionMenu';
import { getUserInitials } from '@/base/utils/user';
import type { TripMember, TripMemberRole } from '../../types/member.types';
import RoleBadge from './RoleBadge';

interface TripMemberRowProps {
  member: TripMember;
  isCurrentUserOwner: boolean;
  currentUserRole?: TripMemberRole;
  currentUserId?: string | number;
  onEditRole: (member: TripMember) => void;
  onRemove: (member: TripMember) => void;
  onAccept?: (member: TripMember) => void;
}

const TripMemberRow = ({
  member,
  isCurrentUserOwner,
  currentUserRole,
  currentUserId,
  onEditRole,
  onRemove,
  onAccept,
}: TripMemberRowProps) => {
  const t = useTranslations('members');

  const isSelf =
    currentUserId !== undefined &&
    String(member.userId) === String(currentUserId);
  const isTargetOwner = member.role === 'OWNER';
  const isTargetVice = member.role === 'VICE';
  const canAccept =
    member.status === 'INVITED' && !member.requiresInviteeResponse &&
    (isCurrentUserOwner ||
      (currentUserRole === 'VICE' && member.role === 'MEMBER'));
  const canEditRole = !isSelf && !isTargetOwner && isCurrentUserOwner;
  const canRemove =
    !isSelf &&
    !isTargetOwner &&
    (isCurrentUserOwner || (currentUserRole === 'VICE' && !isTargetVice));

  const menuItems: AppActionMenuItem[] = [];

  if (canEditRole) {
    menuItems.push({
      id: 'edit-role',
      label: t('actions.changeRole'),
      icon: <AppEditIcon fontSize="small" />,
      onClick: () => onEditRole(member),
    });
  }

  if (canRemove && !(canAccept && onAccept)) {
    menuItems.push({
      id: 'remove-member',
      label:
        member.status === 'INVITED'
          ? t(member.requiresInviteeResponse ? 'actions.withdrawInvitation' : 'actions.rejectMember')
          : t('actions.removeMember'),
      icon: <DeleteOutlineRoundedIcon fontSize="small" />,
      danger: true,
      onClick: () => onRemove(member),
    });
  }


  return (
    <Stack
      component="li"
      spacing={1.5}
      sx={{
        py: 2,
        minWidth: 0,
      }}
    >
      <Stack
        direction="row"
        useFlexGap
        spacing={1.25}
        sx={{ alignItems: 'center', minWidth: 0 }}
      >
        <Avatar
          src={member.avatarUrl || undefined}
          alt={member.name}
          sx={{
            width: 40,
            height: 40,
            bgcolor: (theme) => member.role === 'OWNER' ? 'primary.main'
              : `color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).primary.light} 16%, ${(theme.vars?.palette ?? theme.palette).background.paper})`,
            color: member.role === 'OWNER' ? 'primary.contrastText' : 'text.primary',
            fontWeight: 700,
            fontSize: '14px',
            flexShrink: 0,
          }}
        >
          {getUserInitials(member.name || member.email)}
        </Avatar>
        <Stack spacing={0.5} sx={{ minWidth: 0, flex: 1 }}>
          <Stack direction="row" useFlexGap spacing={0.75} sx={{ alignItems: 'center', flexWrap: 'wrap', minWidth: 0 }}>
            <Typography sx={{ fontWeight: 700, fontSize: '14px', color: 'text.primary', overflowWrap: 'anywhere', minWidth: 0 }}>
              {isSelf ? t('you') : member.name || member.email}
            </Typography>
            <RoleBadge role={member.role} />
            {member.status !== 'ACTIVE' && (
              <Chip
                size="small"
                label={member.requiresInviteeResponse ? t('awaitingInvitee') : t(`statuses.${member.status}`)}
                color={member.status === 'INVITED' ? 'warning' : 'default'}
                sx={{ height: 20, fontSize: '11px', fontWeight: 600, borderRadius: 'var(--app-radius-badge)' }}
              />
            )}
          </Stack>
          <Typography title={member.email} noWrap sx={{ fontSize: '12px', color: 'text.secondary', minWidth: 0 }}>
            {member.email}
          </Typography>
        </Stack>
        {menuItems.length > 0 && (
          <Box data-liquid-skip sx={{ display: 'flex', flexShrink: 0 }}>
            <AppActionMenu
              items={menuItems}
              ariaLabel={t('memberActions', {
                name: member.name || member.email,
              })}
              size="medium"
              minTouchTarget
              triggerSx={{
                bgcolor: 'transparent',
                boxShadow: 'none',
                '&:hover, &:active': { bgcolor: 'transparent' },
                '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 },
              }}
            />
          </Box>
        )}
      </Stack>
      {canAccept && onAccept && (
        <Stack
          direction="row"
          useFlexGap
          spacing={1}
          sx={{
            flexWrap: 'wrap',
            '& > .MuiButton-root': { flex: '1 0 auto', minHeight: 44 },
          }}
        >
          <AppButton
            intent="primary"
            size="small"
            onClick={() => onAccept(member)}
          >
            {t('actions.acceptBtn')}
          </AppButton>
          <AppButton
            intent="danger"
            size="small"
            onClick={() => onRemove(member)}
          >
            {t('actions.rejectMember')}
          </AppButton>
        </Stack>
      )}
    </Stack>
  );
};

export default TripMemberRow;
