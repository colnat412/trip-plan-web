'use client';

import { useCallback, useEffect, useEffectEvent, useId, useRef, useState, type ReactNode, type Ref } from 'react';
import { useTranslations } from 'next-intl';
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Fade,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import { visuallyHidden } from '@mui/utils';
import useMobileOverlayBack from '@/base/hooks/use-mobile-overlay-back';
import { DialogDraftContext } from '@/base/hooks/use-dialog-draft';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import AppButton from './AppButton';
import AppPageLoadingProvider from '@/base/providers/AppPageLoadingProvider';
import { contentColumn } from '@/base/theme/content-layout';
import AppMascot from './AppMascot';
import AppDialogSlide from './AppDialogSlide';
import AppSheetHandle from './AppSheetHandle';
import AppBackHeader from './AppBackHeader';
import { useFinanceStyle } from '@/base/providers/FinanceStyleProvider';
import { financeStyles } from '@/base/theme/finance';
import { FORM_SPACING } from '@/base/theme/layout';
import { glassSurface } from '@/base/theme/surfaces';

export interface AppDialogProps {
  open: boolean;
  onClose: () => void;
  onBack?: () => void;
  title: string;
  titleAdornment?: ReactNode;
  description?: string;
  icon?: ReactNode;
  children: ReactNode;
  actions?: ReactNode;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  closeDisabled?: boolean;
  hideCloseButton?: boolean;
  closeLabel?: string;
  mobileFullScreen?: boolean;
  mobilePresentation?: 'sheet' | 'dialog' | 'screen';
  protectChanges?: boolean;
  hasUnsavedChanges?: boolean;
  mobileCloseLabel?: string;
  contentRef?: Ref<HTMLDivElement>;
  /** Opt in when a child region, rather than the whole dialog body, owns scrolling. */
  contentScroll?: 'dialog' | 'children';
  headerNavigation?: 'back' | 'close';
  showCancelAction?: boolean;
  hideHeader?: boolean;
  headerActions?: ReactNode;
  titleAlign?: 'center' | 'left';
  paperSx?: SxProps<Theme>;
  /** Use static glass or opt into Liquid Glass outside the trip workspace. */
  surface?: 'default' | 'glass' | 'liquid';
}

const AppDialog = ({
  open,
  onClose,
  onBack,
  title,
  titleAdornment,
  description,
  icon,
  children,
  actions,
  maxWidth = 'sm',
  fullWidth = true,
  closeDisabled = false,
  hideCloseButton = false,
  closeLabel,
  mobileFullScreen = false,
  mobilePresentation = 'sheet',
  mobileCloseLabel,
  contentRef,
  contentScroll = 'dialog',
  headerNavigation = 'back',
  showCancelAction = false,
  hideHeader = false,
  headerActions,
  titleAlign = 'center',
  paperSx,
  surface = 'default',
  protectChanges = false,
  hasUnsavedChanges = false,
}: AppDialogProps) => {
  const t = useTranslations('dialog');
  const titleId = useId();
  const descriptionId = useId();
  const theme = useTheme();
  const finance = useFinanceStyle();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const fullScreen = isMobile && (mobileFullScreen || mobilePresentation === 'screen');
  const isSheet = isMobile && !fullScreen && mobilePresentation === 'sheet';
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const draftChecks = useRef(new Set<() => boolean>());
  const paperRef = useRef<HTMLDivElement>(null);
  const [discardOpen, setDiscardOpen] = useState(false);
  const registerDraft = useCallback((check: () => boolean) => {
    draftChecks.current.add(check);
    return () => { draftChecks.current.delete(check); };
  }, []);
  const requestClose = () => {
    if (closeDisabled) return false;
    if (discardOpen) {
      setDiscardOpen(false);
      return false;
    }
    if (protectChanges && (hasUnsavedChanges || [...draftChecks.current].some((check) => check()))) {
      setDiscardOpen(true);
      return false;
    }
    onClose();
    return true;
  };
  const requestBack = () => {
    if (closeDisabled) return false;
    if (onBack && !discardOpen) {
      onBack();
      return false;
    }
    return requestClose();
  };
  useMobileOverlayBack(open && isMobile && !hideCloseButton, requestBack);
  const warnBeforeUnload = useEffectEvent((event: BeforeUnloadEvent) => {
    if (hasUnsavedChanges || [...draftChecks.current].some((check) => check())) {
      event.preventDefault();
      event.returnValue = '';
    }
  });
  useEffect(() => {
    if (!open || !protectChanges) return;
    const warn = (event: BeforeUnloadEvent) => warnBeforeUnload(event);
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [open, protectChanges]);

  return (
    <DialogDraftContext.Provider value={protectChanges ? registerDraft : null}>
      <Dialog
        open={open}
        data-app-dialog-id={titleId}
        onClose={requestClose}
        onClick={(event) => event.stopPropagation()}
        onClickCapture={(event) => {
          const target = event.target as HTMLElement;
          if (target.closest('[data-app-dialog-id]')?.getAttribute('data-app-dialog-id') !== titleId) return;
          const button = target.closest('[data-dialog-action="cancel"]');
          if (!button) return;
          event.preventDefault();
          event.stopPropagation();
          requestClose();
        }}
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        fullWidth={fullWidth}
        fullScreen={fullScreen}
        maxWidth={maxWidth}
        slots={{ transition: isSheet ? AppDialogSlide : Fade }}
        transitionDuration={reducedMotion ? 0 : isSheet ? { enter: 220, exit: 180 } : undefined}
        slotProps={{
          container: {
            sx: isSheet ? {
              alignItems: 'flex-end',
            } : !fullScreen ? {
              [theme.breakpoints.down('sm')]: {
                px: 'max(16px, env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px))',
                py: 'max(16px, env(safe-area-inset-top, 0px), env(safe-area-inset-bottom, 0px))',
              },
            } : undefined,
          },
          paper: {
            ref: paperRef,
            ...(isSheet ? { 'data-app-sheet': '' } : {}),
            ...(surface === 'glass' ? { 'data-liquid-skip': true } : {}),
            ...(surface === 'liquid' || (isSheet && surface !== 'glass') ? { 'data-liquid-dialog': '' } : {}),
            sx: [{
              borderRadius: fullScreen ? 0 : 'var(--app-radius-dialog)',
              p: 0,
              ...(finance && surface !== 'liquid' && {
                ...financeStyles(theme),
                backgroundImage: 'none',
                backdropFilter: 'none',
                WebkitBackdropFilter: 'none',
                cornerShape: 'round',
                '& .MuiDialogTitle-root': {
                  border: 0, py: 0, minHeight: 'var(--app-dialog-header-height)',
                  '& .MuiIconButton-root': { borderRadius: '50%' },
                },
                '& .MuiDialogContent-root': { backgroundColor: 'var(--app-finance-background)' },
                '& .MuiDialogActions-root': {
                  pt: 1.5, pb: 2,
                  backgroundColor: 'var(--app-finance-background)',
                },
              }),
              ...(!fullScreen && !isSheet && {
                [theme.breakpoints.down('sm')]: {
                  // Container padding owns the inset; reset MUI's default margin.
                  m: 0,
                  width: fullWidth ? '100%' : 'auto',
                  maxHeight: 'min(var(--app-dialog-max-height), calc(100dvh - 32px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)))',
                  borderRadius: 'var(--app-radius-dialog)',
                  minWidth: 0,
                },
              }),
              ...(isSheet && {
                '--app-dialog-header-height': '36px',
                ...(surface !== 'liquid' && {
                  backgroundColor: (theme.vars?.palette ?? theme.palette).background.paper,
                  backgroundImage: 'none',
                  backdropFilter: 'none', WebkitBackdropFilter: 'none',
                  '@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))': {
                    backgroundColor: (theme.vars?.palette ?? theme.palette).background.paper,
                    backdropFilter: 'none', WebkitBackdropFilter: 'none',
                  },
                }),
                // Fit content from the bottom; long sheets leave the page visible above.
                m: 0,
                width: '100%',
                maxWidth: '100%',
                height: 'auto',
                maxHeight: 'calc(100dvh - max(48px, env(safe-area-inset-top, 0px)))',
                borderRadius: 'var(--app-radius-dialog) var(--app-radius-dialog) 0 0',
                pb: 'env(safe-area-inset-bottom, 0px)',
                pl: 'env(safe-area-inset-left, 0px)',
                pr: 'env(safe-area-inset-right, 0px)',
                '& .MuiButton-root[data-dialog-action="primary"]': {
                  width: '100%',
                  minWidth: 0,
                  flex: '1 0 100%',
                  ml: 0,
                },
                // A cancel/save pair shares the row, including when it lives
                // inside the form instead of the dialog footer.
                '& :where(:has(> .MuiButton-root[data-dialog-action="cancel"]):has(> .MuiButton-root[data-dialog-action="primary"])) > .MuiButton-root[data-dialog-action]': {
                  width: 'auto',
                  minWidth: 0,
                  flex: '1 1 0',
                  whiteSpace: 'normal',
                  overflowWrap: 'anywhere',
                },
              }),
              ...(fullScreen && {
                height: '100dvh',
                pt: 'env(safe-area-inset-top, 0px)',
                pb: 'env(safe-area-inset-bottom, 0px)',
                pl: 'env(safe-area-inset-left, 0px)',
                pr: 'env(safe-area-inset-right, 0px)',
                // Only explicitly marked footer actions participate in this layout.
                ...(!hideCloseButton && !showCancelAction && {
                  '& .MuiButton-root[data-dialog-action="cancel"]': {
                    display: 'none',
                  },
                }),
                '& .MuiButton-root[data-dialog-action="primary"]': {
                  width: '100%',
                  minWidth: 0,
                  flex: '1 0 100%',
                  ml: 0,
                },
              }),
            }, ...(surface === 'liquid' && !fullScreen ? [{
              ...glassSurface(theme, 'overlay', { opacity: 82, blur: 18 }),
              '--lg-panel-fill': `color-mix(in srgb, ${(theme.vars?.palette ?? theme.palette).background.paper} 82%, transparent)`,
              '--lg-glass-blur': '18px',
              '& .MuiDialogTitle-root, & .MuiDialogContent-root, & .MuiDialogActions-root': {
                backgroundColor: 'transparent', backgroundImage: 'none',
              },
            }] : []), ...(surface === 'glass' && !fullScreen ? [{
              ...glassSurface(theme, 'overlay'),
              '& .MuiDialogTitle-root, & .MuiDialogContent-root, & .MuiDialogActions-root': {
                backgroundColor: 'transparent', backgroundImage: 'none',
              },
              '& .MuiInputBase-root': glassSurface(theme, 'navigation', { opacity: 76, blur: 10 }),
              // MUI's fieldset owns the outline and the floating-label notch.
              '& .MuiOutlinedInput-root': { border: 0, boxShadow: 'none' },
            }] : []), ...(Array.isArray(paperSx) ? paperSx : paperSx ? [paperSx] : [])],
          },
        }}
      >
        {isSheet && (
          <AppSheetHandle targetRef={paperRef} onDismiss={requestClose} label={closeLabel ?? t('close')} disabled={closeDisabled || hideCloseButton} />
        )}
        {hideHeader ? (
          <Box sx={visuallyHidden}>
            <Typography id={titleId} component="h2">{title}</Typography>
            {description && <Typography id={descriptionId}>{description}</Typography>}
          </Box>
        ) : <DialogTitle
          component="div"
          sx={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: 1, px: 2, py: isSheet || fullScreen || titleAlign === 'left' || onBack ? 0 : 0.75,
            minHeight: 'var(--app-dialog-header-height)', flexShrink: 0,
            ...(isSheet && { backgroundColor: surface === 'liquid' ? 'transparent' : 'background.paper', borderBottom: 0 }),
          }}
        >
          {headerNavigation === 'back' && (fullScreen || titleAlign === 'left' || onBack) ? (
            <AppBackHeader
              title={title}
              titleAdornment={titleAdornment}
              titleAlign={titleAlign}
              actions={headerActions}
              description={description}
              titleId={titleId}
              descriptionId={descriptionId}
              headingComponent="h2"
              onBack={requestBack}
              backLabel={mobileCloseLabel ?? t('back')}
              backDisabled={closeDisabled}
              hideBack={hideCloseButton}
            />
          ) : (
            <>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', minWidth: 0, flex: 1 }}>
                {icon && !isSheet && (
                  <Box sx={{
                    width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    borderRadius: 'var(--app-radius-control)', bgcolor: 'primary.main',
                    color: 'primary.contrastText', flexShrink: 0,
                  }}>{icon}</Box>
                )}
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center', minWidth: 0 }}>
                    <Typography id={titleId} component="h2" noWrap title={title} sx={{
                      minWidth: 0,
                      fontFamily: 'var(--font-display)', fontSize: { xs: '17px', sm: '18px' },
                      fontWeight: 600, color: 'text.primary',
                    }}>{title}</Typography>
                    {titleAdornment && <Box sx={{ display: 'inline-flex', flexShrink: 0 }}>{titleAdornment}</Box>}
                  </Stack>
                  {description && (
                    <Typography id={descriptionId} variant="caption" sx={{ color: 'text.secondary', display: 'block', lineHeight: 1.4, overflowWrap: 'anywhere' }}>
                      {description}
                    </Typography>
                  )}
                </Box>
              </Stack>
              {headerActions}
              {!hideCloseButton && !isSheet && (
                <IconButton
                  onClick={requestClose}
                  disabled={closeDisabled}
                  size="small"
                  aria-label={closeLabel ?? t('close')}
                  sx={{ width: 'var(--app-dialog-control-size)', height: 'var(--app-dialog-control-size)', flexShrink: 0 }}
                >
                  <CloseRoundedIcon fontSize="small" />
                </IconButton>
              )}
            </>
          )}
        </DialogTitle>}

        <DialogContent
          ref={contentRef}
          sx={{
            p: 2,
            // MUI removes top padding immediately after DialogTitle; keep one shared inset.
            '.MuiDialogTitle-root + &': { pt: isSheet ? 1 : 2 },
            display: 'flex',
            flexDirection: 'column',
            gap: FORM_SPACING,
            minHeight: 0,
            flex: fullScreen ? '1 1 auto' : '0 1 auto',
            ...(contentScroll === 'children' && { flex: '1 1 0' }),
            overflowY: contentScroll === 'children' ? 'hidden' : 'auto',
            overscrollBehaviorY: 'contain',
          }}
        >
          <AppPageLoadingProvider scope="section" variant="component" fitContent={!fullScreen && contentScroll !== 'children'} contained={contentScroll === 'children'}>
            <Box sx={{ ...contentColumn, gap: FORM_SPACING,
              ...(!fullScreen && contentScroll !== 'children' && { flex: '0 0 auto' }),
              ...(contentScroll === 'children' && { flex: '1 1 0', overflow: 'hidden' }) }}>{children}</Box>
          </AppPageLoadingProvider>
        </DialogContent>

        {actions && (
          <DialogActions
            disableSpacing
            sx={{
              px: 2,
              // Đệm dưới của nội dung đã tạo khoảng cách; không cộng thêm đệm trên.
              pt: 0,
              pb: 2,
              gap: 1.5,
              flexWrap: 'wrap',
              flexShrink: 0,
              '& > .MuiButton-root': {
                flex: { xs: '1 0 auto', sm: '0 0 auto' },
                minWidth: 0,
                maxWidth: '100%',
                overflowWrap: 'anywhere',
              },
            }}
          >
            {actions}
          </DialogActions>
        )}
      </Dialog>
      <Dialog
        open={open && discardOpen}
        onClose={() => setDiscardOpen(false)}
        aria-labelledby={`${titleId}-discard`}
        aria-describedby={`${descriptionId}-discard`}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            ...{ 'data-liquid-skip': true },
            sx: theme => glassSurface(theme, 'overlay'),
          },
        }}
      >
        <DialogTitle component="div" sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5, pt: 3 }}>
          <AppMascot mood="warning" size={112} />
          <Typography id={`${titleId}-discard`} component="h2" sx={{ fontSize: 18, fontWeight: 600 }}>{t('discardTitle')}</Typography>
        </DialogTitle>
        <DialogContent id={`${descriptionId}-discard`} sx={{ textAlign: 'center', color: 'text.secondary' }}>{t('discardDescription')}</DialogContent>
        <DialogActions disableSpacing sx={{ p: 2, gap: 1, flexWrap: 'wrap', '& > .MuiButton-root': { flex: '1 1 auto', minWidth: 0 } }}>
          <AppButton intent="secondary" wrapLabel
            sx={theme => glassSurface(theme, 'navigation')}
            onClick={() => setDiscardOpen(false)}>{t('keepEditing')}</AppButton>
          <AppButton intent="danger" wrapLabel disabled={closeDisabled}
            sx={theme => {
              const palette = theme.vars?.palette ?? theme.palette;
              return {
                ...glassSurface(theme, 'navigation', { backgroundColor: palette.error.main, opacity: 100 }),
                color: palette.error.contrastText,
                '&:hover, &:active': { backgroundColor: palette.error.dark, color: palette.error.contrastText },
                '@media (forced-colors: active)': { backgroundColor: 'ButtonFace', color: 'ButtonText', borderColor: 'ButtonText' },
              };
            }} onClick={() => {
            setDiscardOpen(false);
            onClose();
          }}>{t('discard')}</AppButton>
        </DialogActions>
      </Dialog>
    </DialogDraftContext.Provider>
  );
};

export default AppDialog;
