'use client';

import Link from '@/base/components/ui/AppLink';
import { useState } from 'react';
import { Avatar, ButtonBase, Stack, Typography } from '@mui/material';
import CollectionsBookmarkOutlinedIcon from '@mui/icons-material/CollectionsBookmarkOutlined';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { useTranslations } from 'next-intl';
import { AppErrorState, AppLoadingState, AppPageContainer, AppPageHeader } from '@/base/components/ui';
import AppPreferenceGroup from '@/base/components/preferences/AppPreferenceGroup';
import AppPreferenceRow from '@/base/components/preferences/AppPreferenceRow';
import { getUserInitials } from '@/base/utils';
import { useUserContext } from '../context/UserContext';
import ProfileDialog from './ProfileDialog';
import SettingsView from './SettingsView';
import { FORM_CONTENT_WIDTH, PAGE_SPACING } from '@/base/theme/layout';

const ProfileView = () => {
  const t = useTranslations('profile');
  const preferences = useTranslations('preferences');
  const { user, isLoading, error, refetchUser } = useUserContext();
  const [editOpen, setEditOpen] = useState(false);
  const account = isLoading ? <AppLoadingState local /> : error || !user ? <AppErrorState status={error?.status} onRetry={() => refetchUser()} /> : (
    <AppPreferenceGroup title={preferences('accountGroup')}>
      <ButtonBase onClick={() => setEditOpen(true)} aria-label={t('editProfile')} aria-haspopup="dialog"
        sx={{ width: '100%', minWidth: 0, minHeight: 56, py: 1, gap: 1.25, justifyContent: 'flex-start', textAlign: 'left',
          borderRadius: 'var(--app-radius-small)',
          '&:hover': { bgcolor: 'action.hover' },
          '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 } }}>
        <Avatar src={user.avatarUrl || undefined} alt={user.name || t('title')}
          sx={{ width: 36, height: 36, flexShrink: 0, bgcolor: 'action.selected', color: 'primary.main' }}>
          {getUserInitials(user.name || '')}
        </Avatar>
        <Stack spacing={0.5} useFlexGap sx={{ minWidth: 0, flex: 1 }}>
          <Typography sx={{ fontSize: 14, fontWeight: 600, overflowWrap: 'anywhere' }}>{user.name}</Typography>
          <Typography color="text.secondary" sx={{ fontSize: 12, overflowWrap: 'anywhere' }}>{user.email}</Typography>
        </Stack>
        <ChevronRightRoundedIcon sx={{ fontSize: 20, color: 'text.secondary', flexShrink: 0 }} />
      </ButtonBase>
      <ButtonBase component={Link} href="/profile/collections"
        sx={{
          width: '100%', borderRadius: 'var(--app-radius-small)', textAlign: 'left',
          '&:hover': { bgcolor: 'action.hover' },
          '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 },
        }}>
        <AppPreferenceRow compact icon={<CollectionsBookmarkOutlinedIcon />} label={t('collections')}>
          <ChevronRightRoundedIcon sx={{ fontSize: 20, color: 'text.secondary', flexShrink: 0 }} />
        </AppPreferenceRow>
      </ButtonBase>
    </AppPreferenceGroup>
  );
  return <AppPageContainer sx={{ alignItems: 'center' }}>
    <Stack sx={{ width: '100%', maxWidth: FORM_CONTENT_WIDTH, minWidth: 0, gap: PAGE_SPACING }}>
      <AppPageHeader title={t('pageTitle')} />
      <SettingsView account={account} />
    </Stack>
    {user && <ProfileDialog open={editOpen} onClose={() => setEditOpen(false)} user={user} />}
  </AppPageContainer>;
};

export default ProfileView;
