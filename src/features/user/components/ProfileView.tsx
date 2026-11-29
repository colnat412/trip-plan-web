'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Avatar, ButtonBase, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import CollectionsBookmarkOutlinedIcon from '@mui/icons-material/CollectionsBookmarkOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { useTranslations } from 'next-intl';
import { AppCard, AppErrorState, AppLoadingState, AppPageContainer, AppPageHeader } from '@/base/components/ui';
import { getUserInitials } from '@/base/utils';
import { useUserContext } from '../context/UserContext';
import ProfileDialog from './ProfileDialog';

const ProfileView = () => {
  const t = useTranslations('profile');
  const preferences = useTranslations('preferences');
  const { user, isLoading, error, refetchUser } = useUserContext();
  const [editOpen, setEditOpen] = useState(false);
  return <AppPageContainer>
    <Stack spacing={2.5} useFlexGap sx={{ width: '100%', maxWidth: 640, alignSelf: 'center', minWidth: 0 }}>
      <AppPageHeader title={t('pageTitle')} titleActions={
        <Tooltip title={t('editProfile')}>
          <IconButton onClick={() => setEditOpen(true)} aria-label={t('editProfile')}
            disabled={isLoading || !user || !!error} sx={{ width: 44, height: 44, color: 'text.primary' }}>
            <EditOutlinedIcon />
          </IconButton>
        </Tooltip>
      } />
      {isLoading ? <AppLoadingState local /> : error || !user ? <AppErrorState status={error?.status} onRetry={() => refetchUser()} /> : <>
        <AppCard component="section" aria-label={t('title')}>
          <Stack direction="row" spacing={1.5} useFlexGap sx={{ alignItems: 'center', minWidth: 0 }}>
            <Avatar src={user.avatarUrl || undefined} alt={user.name || t('title')}
              sx={{ width: 56, height: 56, flexShrink: 0, bgcolor: 'action.selected', color: 'primary.main' }}>
              {getUserInitials(user.name || '')}
            </Avatar>
            <Stack spacing={0.5} useFlexGap sx={{ minWidth: 0 }}>
              <Typography sx={{ fontWeight: 600, overflowWrap: 'anywhere' }}>{user.name}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>{user.email}</Typography>
            </Stack>
          </Stack>
        </AppCard>
        <Stack component="nav" aria-label={t('pageTitle')} spacing={1.5} useFlexGap>
          {[
            { href: '/profile/collections', label: t('collections'), icon: <CollectionsBookmarkOutlinedIcon sx={{ color: 'primary.main', flexShrink: 0 }} /> },
            { href: '/settings', label: preferences('settings'), icon: <SettingsOutlinedIcon sx={{ color: 'primary.main', flexShrink: 0 }} /> },
          ].map(item => <ButtonBase key={item.href} component={Link} href={item.href}
            sx={{
              width: '100%', minHeight: 64, px: 2, py: 1.5, gap: 1.5,
              border: 1, borderColor: 'divider', borderRadius: 'var(--app-radius-card)', bgcolor: 'background.paper',
              color: 'text.primary', justifyContent: 'flex-start', textAlign: 'left',
              '&:hover': { bgcolor: 'action.hover' },
              '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2 },
            }}>
            {item.icon}
            <Typography sx={{ flex: 1, fontWeight: 600, overflowWrap: 'anywhere' }}>{item.label}</Typography>
            <ChevronRightRoundedIcon sx={{ color: 'text.secondary', flexShrink: 0 }} />
          </ButtonBase>)}
        </Stack>
        <ProfileDialog open={editOpen} onClose={() => setEditOpen(false)} user={user} />
      </>}
    </Stack>
  </AppPageContainer>;
};

export default ProfileView;
