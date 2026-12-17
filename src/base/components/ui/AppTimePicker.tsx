'use client';

import { useId, useState, type MouseEvent, type ReactNode } from 'react';
import { Box, FormHelperText, Stack, Typography } from '@mui/material';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import { MultiSectionDigitalClock } from '@mui/x-date-pickers/MultiSectionDigitalClock';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { enUS, viVN } from '@mui/x-date-pickers/locales';
import { useLocale, useTranslations } from 'next-intl';
import 'dayjs/locale/vi';
import AppSegmentedControl from './AppSegmentedControl';
import AppButton from './AppButton';
import AppPopover from './AppPopover';
import useMobileOverlayBack from '@/base/hooks/use-mobile-overlay-back';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import AppPickerField from './AppPickerField';
import { formatPickerTimeRange, isTimeRangeValid, parsePickerTime, type TimeRange } from '@/base/utils/time';

interface AppTimePickerContextParams {
    value: string;
    onOpen: () => void;
    open: boolean;
    dialogId: string;
    disabled?: boolean;
  }

interface CommonTimePickerProps {
  label: string;
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: ReactNode;
  // Thay ô nhập mặc định bằng nút tuỳ ý (ví dụ nhãn giờ trên thẻ hoạt động).
  renderTrigger?: (context: AppTimePickerContextParams) => ReactNode;
}

export interface AppTimePickerSingleProps extends CommonTimePickerProps {
  mode?: 'single'; value: string; onChange: (value: string) => void;
}

export interface AppTimePickerRangeProps extends CommonTimePickerProps {
  mode: 'range'; value: TimeRange; onChange: (value: TimeRange) => void;
}

export type AppTimePickerProps = AppTimePickerSingleProps | AppTimePickerRangeProps;

const AppTimePicker = (props: AppTimePickerProps) => {
  const { label, disabled, required = false, error, helperText, renderTrigger } = props;
  const t = useTranslations('timePicker');
  const locale = useLocale();
  const dialogId = useId();
  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);
  const [pickerAnchor, setPickerAnchor] = useState<HTMLElement | null>(null);
  const [popupHeight, setPopupHeight] = useState(320);
  const [clockRows, setClockRows] = useState(3);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  useMobileOverlayBack(open && isMobile, () => { setOpen(false); return true; });
  const [draft, setDraft] = useState<TimeRange>(['', '']);
  const [active, setActive] = useState<0 | 1>(0);
  const range = props.mode === 'range';
  const valid = range ? isTimeRangeValid(draft, required)
    : (!required && !draft[0]) || !!parsePickerTime(draft[0]);
  const invalidOrder = !!draft[0] && !!draft[1] && draft[1] < draft[0];

  const openPicker = () => {
    if (disabled) return;
    // Anchor the visible capsule/input, rather than its wider layout wrapper.
    const trigger = anchorEl?.querySelector<HTMLElement>('[data-activity-time], .MuiInputBase-root') ?? anchorEl;
    if (trigger) {
      const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
      const below = Math.floor(viewportHeight - trigger.getBoundingClientRect().bottom - 12);
      setPickerAnchor(trigger);
      setPopupHeight(Math.max(220, Math.min(320, below)));
      setClockRows(below < 260 ? 2 : 3);
    }
    setDraft(props.mode === 'range' ? [...props.value] : [props.value, '']);
    setActive(0);
    setOpen(true);
  };
  const apply = () => {
    if (!valid || disabled) return;
    if (props.mode === 'range') props.onChange(draft);
    else props.onChange(draft[0]);
    setOpen(false);
  };
  const clearActive = (event: MouseEvent<HTMLButtonElement>) => {
    setDraft(previous => active === 0 ? ['', previous[1]] : [previous[0], '']);
    // Clearing disables this button. Keep focus inside the popup so Escape
    // and keyboard navigation continue working instead of falling to <body>.
    event.currentTarget.closest<HTMLElement>('[role="dialog"]')?.focus({ preventScroll: true });
  };
  const clockHeight = clockRows * 32 + 8;

  return (
    <>
      <Box ref={setAnchorEl} sx={{ minWidth: 0 }}>
        {renderTrigger ? renderTrigger({
          value: props.mode === 'range' ? formatPickerTimeRange(props.value) : props.value,
          onOpen: openPicker,
          open,
          dialogId,
          disabled,
        }) : (
          <AppPickerField
            label={label}
            value={props.mode === 'range' ? formatPickerTimeRange(props.value) : props.value}
            placeholder={range ? t('rangePlaceholder') : t('placeholder')}
            disabled={disabled}
            required={required}
            error={error}
            helperText={helperText}
            open={open}
            dialogId={dialogId}
            onOpen={openPicker}
            icon={<AccessTimeRoundedIcon color="action" />}
          />
        )}
      </Box>
      <AppPopover
        onClick={(event) => event.stopPropagation()}
        anchorEl={pickerAnchor}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        marginThreshold={8}
        width={248}
        maxHeight={popupHeight}
        density="compact"
        surface="solid"
        label={label}
        open={open}
        onClose={() => setOpen(false)}
        title={renderTrigger ? undefined : label}
        actions={<Box sx={{ display: 'flex', gap: 1 }}>
          {!required && <AppButton intent="text" size="small" onClick={clearActive}
            aria-label={t(range ? active === 0 ? 'clearStart' : 'clearEnd' : 'clear')}
            disabled={disabled || !draft[active]} sx={{ flex: 1, minWidth: 0, minHeight: 36, fontSize: 12, px: 1 }}>{t('clear')}</AppButton>}
          <AppButton onClick={apply} size="small" disabled={!valid || disabled}
            sx={{ flex: 1, minWidth: 0, minHeight: 36, fontSize: 12, px: 1 }}>{t('apply')}</AppButton>
        </Box>}
      >
        {open && (
          <Stack id={dialogId} spacing={1} sx={{ minWidth: 0 }}>
            {range && (
              <AppSegmentedControl<0 | 1>
                value={active}
                onChange={setActive}
                label={t('rangeLabel')}
                disabled={disabled}
                buttonSx={{ minHeight: 32, px: 0.5, py: 0.25 }}
                options={([0, 1] as const).map(index => ({
                  value: index,
                  ariaLabel: t(index === 0 ? 'start' : 'end'),
                  label: <Stack direction="row" spacing={0.5} sx={{ minWidth: 0, alignItems: 'center' }}>
                    <Typography sx={{ fontSize: 13, fontWeight: 600 }}>{draft[index] || '--:--'}</Typography>
                  </Stack>,
                }))}
              />
            )}
            <Stack spacing={0.5} sx={{ minWidth: 0 }}>
            <Box sx={{ display: 'flex' }} aria-hidden="true">
              <Typography sx={{ flex: 1, textAlign: 'center', fontSize: '11px', color: 'text.secondary' }}>{t('hours')}</Typography>
              <Typography sx={{ flex: 1, textAlign: 'center', fontSize: '11px', color: 'text.secondary' }}>{t('minutes')}</Typography>
            </Box>
            <LocalizationProvider
              dateAdapter={AdapterDayjs}
              adapterLocale={locale === 'vi' ? 'vi' : 'en'}
              localeText={(locale === 'vi' ? viVN : enUS).components.MuiLocalizationProvider.defaultProps.localeText}
            >
              <MultiSectionDigitalClock
                key={active}
                value={parsePickerTime(draft[active])}
                referenceDate={parsePickerTime('00:00')!}
                ampm={false}
                timeSteps={{ hours: 1, minutes: 1 }}
                views={['hours', 'minutes']}
                disabled={disabled}
                onChange={(time) => {
                  if (!time?.isValid()) return;
                  setDraft((previous) => {
                    const next: TimeRange = [...previous];
                    next[active] = time.format('HH:mm');
                    return next;
                  });
                }}
                sx={{
                  width: '100%', minWidth: 0, height: clockHeight, maxHeight: clockHeight,
                  // Keep complete rows inside the available space below the trigger.
                  '& .MuiMultiSectionDigitalClockSection-root': { flex: 1, width: 'auto', minWidth: 0, px: 0.5, py: '4px', maxHeight: clockHeight },
                  '& .MuiMultiSectionDigitalClockSection-item': { width: '100%', m: 0, py: 0, borderRadius: 'var(--app-radius-control)', minHeight: 32, height: 32, fontSize: 12 },
                }}
              />
            </LocalizationProvider>
            </Stack>
            {invalidOrder && <FormHelperText error role="alert">{t('invalidOrder')}</FormHelperText>}
          </Stack>
        )}
      </AppPopover>
    </>
  );
};

export default AppTimePicker;
