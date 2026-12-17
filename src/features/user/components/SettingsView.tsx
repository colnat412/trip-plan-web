'use client';

import { useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Box, ButtonBase, Typography } from '@mui/material';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import AppPreferenceRow from '@/base/components/preferences/AppPreferenceRow';
import AppExitButton from '@/base/components/ui/AppExitButton';
import AppPreferenceGroup from '@/base/components/preferences/AppPreferenceGroup';
import AppPreferences from '@/base/components/preferences/AppPreferences';
import { APP_VERSION } from '@/base/constants/brand';
import { useUserContext } from '../context/UserContext';
import useLogout from '@/features/auth/hooks/useLogout';
import useLogoutPasswordWarning from '@/features/auth/hooks/useLogoutPasswordWarning';
import PasswordDialog from './PasswordDialog';
import DeleteAccountDialog from './DeleteAccountDialog';
import NotificationSettings from '@/features/notification/components/NotificationSettings';
import AboutDialog from './AboutDialog';
import { PAGE_SPACING } from '@/base/theme/layout';

interface SettingsViewProps {
  account?: ReactNode;
}

export default function SettingsView({ account }: SettingsViewProps) {
  const t = useTranslations('preferences');
  const u = useTranslations('userMenu');
  const p = useTranslations('passwordSettings');
  const about = useTranslations('about');
  const { user } = useUserContext();
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const { logoutMutation } = useLogout();
  const router = useRouter();
  const { requestLogout, logoutWarning } = useLogoutPasswordWarning(() => {
    logoutMutation.mutate({}, { onSuccess: () => { router.push('/login'); router.refresh(); } });
  }, { busy: logoutMutation.isPending });
  return <>
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: PAGE_SPACING, width: '100%', minWidth: 0 }}>
      {account && <Box sx={{ width: '100%', minWidth: 0 }}>{account}</Box>}
      <Box sx={{ width: '100%', minWidth: 0 }}>
        <AppPreferenceGroup title={t('applicationGroup')}>
          <AppPreferences menuLayout compact languagePresentation="dropdown" />
          <ButtonBase onClick={() => setAboutOpen(true)} aria-haspopup="dialog"
            sx={{ width: '100%', textAlign: 'left', borderRadius: 'var(--app-radius-small)',
              '&:hover': { bgcolor: 'action.hover' },
              '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 } }}>
            <AppPreferenceRow compact icon={<InfoOutlinedIcon />} label={about('title')}>
              <Typography component="span" color="text.secondary" sx={{ fontSize: 12 }}>{APP_VERSION}</Typography>
            </AppPreferenceRow>
          </ButtonBase>
        </AppPreferenceGroup>
      </Box>
      <Box sx={{ width: '100%', minWidth: 0 }}>
        <NotificationSettings compact />
      </Box>
      <Box sx={{ width: '100%', minWidth: 0 }}>
        <AppPreferenceGroup title={t('securityGroup')}>
          <ButtonBase disabled={!user} onClick={() => setPasswordOpen(true)}
            sx={{ width: '100%', textAlign: 'left', borderRadius: 'var(--app-radius-small)',
              '&:hover': { bgcolor: 'action.hover' },
              '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 } }}>
            <AppPreferenceRow compact icon={<LockOutlinedIcon />} label={p(user?.hasPassword === false ? 'setTitle' : 'changeTitle')}>
              <ChevronRightRoundedIcon sx={{ fontSize: 20, color: 'text.secondary', flexShrink: 0 }} />
            </AppPreferenceRow>
          </ButtonBase>
          <ButtonBase disabled={!user} onClick={() => setDeleteOpen(true)}
            sx={{ width: '100%', textAlign: 'left', borderRadius: 'var(--app-radius-small)',
              '&:hover': { bgcolor: 'action.hover' },
              '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 } }}>
            <AppPreferenceRow compact icon={<DeleteOutlineRoundedIcon />} label={t('deleteAccount')} color="error.main">
              <ChevronRightRoundedIcon sx={{ fontSize: 20, flexShrink: 0 }} />
            </AppPreferenceRow>
          </ButtonBase>
        </AppPreferenceGroup>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%', minWidth: 0 }}>
        <AppExitButton fullWidth label={u('logout')} loading={logoutMutation.isPending}
          onClick={requestLogout} />
      </Box>
    </Box>
    <PasswordDialog open={passwordOpen} onClose={() => setPasswordOpen(false)} />
    <DeleteAccountDialog open={deleteOpen} onClose={() => setDeleteOpen(false)} />
    <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
    {logoutWarning}
  </>;
}
