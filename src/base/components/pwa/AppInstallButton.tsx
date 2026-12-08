'use client';

import { useState, useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { Box, ButtonBase, IconButton, Stack, Tooltip } from '@mui/material';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import { AppButton, AppDialog, AppToast, AppLoadingIndicator } from '@/base/components/ui';
import {
  clearInstallError,
  getInstallState,
  getServerInstallState,
  requestInstallation,
  subscribeToInstall,
} from '@/base/pwa/install-store';

import AppPreferenceRow from '../preferences/AppPreferenceRow';
import IOSInstallGuide, { IOS_INSTALL_STEPS } from './IOSInstallGuide';

interface AppInstallButtonProps {
  menuItem?: boolean;
  divider?: boolean;
  compact?: boolean;
  showLabel?: boolean;
}

const AppInstallButton = ({ menuItem = false, divider = false, compact = false, showLabel = false }: AppInstallButtonProps) => {
  const t = useTranslations('pwa');
  const [guideOpen, setGuideOpen] = useState(false);
  const [guideStep, setGuideStep] = useState(0);
  const openGuide = () => {
    setGuideStep(0);
    setGuideOpen(true);
  };
  const { status, isInstalling, hasError } = useSyncExternalStore(
    subscribeToInstall,
    getInstallState,
    getServerInstallState,
  );
  const opensGuide = status === 'ios';
  const visible = status === 'prompt' || status === 'ios';

  return (
    <>
      {visible && (
        menuItem ? (
          <Box sx={{ borderTop: divider ? 1 : 0, borderColor: 'divider' }}>
            <ButtonBase
              type="button"
              disableRipple
              disabled={isInstalling}
              aria-label={t('install')}
              aria-busy={isInstalling || undefined}
              aria-haspopup={opensGuide ? 'dialog' : undefined}
              aria-expanded={opensGuide ? guideOpen : undefined}
              onClick={() => {
                if (opensGuide) openGuide();
                else void requestInstallation();
              }}
              sx={{
                display: 'flex', width: '100%', minHeight: compact ? 48 : 56,
                px: 0, py: 0, textAlign: 'left', justifyContent: 'flex-start',
                borderRadius: 'var(--app-radius-small)',
                bgcolor: 'transparent', color: 'text.primary',
                '@media (hover: hover) and (pointer: fine)': {
                  '&:hover': { bgcolor: 'action.hover' },
                },
                '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 },
                '&.Mui-disabled': { color: 'text.disabled', bgcolor: 'transparent' },
              }}
            >
              <AppPreferenceRow compact={compact} icon={<DownloadRoundedIcon />} label={t('install')}>
                {isInstalling ? <AppLoadingIndicator /> : <ChevronRightRoundedIcon sx={{ fontSize: 20, color: 'text.secondary' }} />}
              </AppPreferenceRow>
            </ButtonBase>
          </Box>
        ) : showLabel ? (
          <AppButton
            intent="secondary"
            startIcon={<DownloadRoundedIcon />}
            loading={isInstalling}
            disabled={isInstalling}
            aria-label={t('install')}
            aria-busy={isInstalling || undefined}
            aria-haspopup={opensGuide ? 'dialog' : undefined}
            aria-expanded={opensGuide ? guideOpen : undefined}
            onClick={() => {
              if (opensGuide) openGuide();
              else void requestInstallation();
            }}
            sx={{
              minHeight: 44, minWidth: 44, px: { xs: 1, sm: 2 }, whiteSpace: 'nowrap',
              '& .MuiButton-startIcon': { m: { xs: 0, sm: '0 8px 0 0' } },
            }}
          >
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>{t('install')}</Box>
          </AppButton>
        ) : (
          <Tooltip title={isInstalling ? '' : t('install')}>
            <IconButton
              type="button"
              loading={isInstalling}
              loadingIndicator={<AppLoadingIndicator />}
              aria-label={t('install')}
              aria-busy={isInstalling || undefined}
              aria-haspopup={opensGuide ? 'dialog' : undefined}
              aria-expanded={opensGuide ? guideOpen : undefined}
              onClick={() => {
                if (opensGuide) openGuide();
                else void requestInstallation();
              }}
              sx={{
                width: 44,
                height: 44,
                flexShrink: 0,
                border: 1,
                borderColor: 'divider',
                bgcolor: 'background.paper',
                color: 'primary.main',
              }}
            >
              <DownloadRoundedIcon />
            </IconButton>
          </Tooltip>
        )
      )}
      <AppDialog
        mobilePresentation="sheet"
        showSheetHandle
        open={guideOpen && opensGuide}
        onClose={() => setGuideOpen(false)}
        title={t('iosTitle')}
        description={t('iosDescription')}
        icon={<DownloadRoundedIcon />}
        maxWidth="xs"
        actions={
          <Stack direction="row" spacing={1} sx={{ width: '100%' }}>
            <AppButton intent="secondary" disabled={guideStep === 0} onClick={() => setGuideStep((step) => Math.max(0, step - 1))}>
              {t('guide.back')}
            </AppButton>
            <AppButton sx={{ flex: 1 }} onClick={() => {
              if (guideStep === IOS_INSTALL_STEPS.length - 1) setGuideOpen(false);
              else setGuideStep((step) => Math.min(IOS_INSTALL_STEPS.length - 1, step + 1));
            }}>
              {guideStep === IOS_INSTALL_STEPS.length - 1 ? t('understood') : t('guide.next')}
            </AppButton>
          </Stack>
        }
      >
        <IOSInstallGuide activeStep={guideStep} />
      </AppDialog>
      <AppToast
        open={hasError}
        severity="error"
        message={t('installError')}
        onClose={clearInstallError}
      />
    </>
  );
};

export default AppInstallButton;
