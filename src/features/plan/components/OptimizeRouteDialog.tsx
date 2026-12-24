'use client';

import { useId, useState } from 'react';
import { Alert, AlertTitle, Box, ButtonBase, ClickAwayListener, Collapse, Divider, FormControlLabel, Tooltip, Stack, Switch, Typography } from '@mui/material';
import InfoOutlined from '@mui/icons-material/InfoOutlined';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import FormatListBulletedRounded from '@mui/icons-material/FormatListBulletedRounded';
import LocationOnRounded from '@mui/icons-material/LocationOnRounded';
import LocationOnOutlined from '@mui/icons-material/LocationOnOutlined';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import { useLocale, useTranslations } from 'next-intl';
import { AppButton, AppDialog, AppSelect, AppTextField, AppTimePicker } from '@/base/components/ui';
import useOptimizedRoute, { type Mode, type SchedulePin } from '../hooks/useOptimizedRoute';
import type { PlanActivity, PlanDay } from '../types';
import ActivityPinPicker from './ActivityPinPicker';
import { formatDistance } from '../services/mapService';

interface Props {
  open: boolean;
  onClose: () => void;
  dayNumber: number;
  day: PlanDay;
  destination?: string;
  activities: PlanActivity[];
  onSaved: () => void;
  onStale: () => void;
}

function suggestedMinutes(a: PlanActivity) {
  if (a.category === 'VISIT' || a.category === 'SIGHTSEEING') return 90;
  return 60;
}
const clock = (value?: string | null) => value?.slice(0, 5) ?? '';
const range = (a: PlanActivity) => [clock(a.startTime), clock(a.endTime)].filter(Boolean).join(' – ');

export default function OptimizeRouteDialog({ open, onClose, dayNumber, day, activities, destination, onSaved, onStale }: Props) {
  const t = useTranslations('plan.optimize');
  const locale = useLocale();
  const difference = new Intl.NumberFormat(locale, { signDisplay: 'exceptZero', maximumFractionDigits: 3 });
  const active = activities.filter(a => a.status !== 'SKIPPED');
  const first = active.findIndex(a => a.status !== 'COMPLETED');
  const remaining = first < 0 ? [] : active.slice(active[first].status === 'IN_PROGRESS' ? first : Math.max(0, first - 1));
  const [pins, setPins] = useState<Record<string, SchedulePin>>({});
  const [stayIds, setStayIds] = useState<string[]>([]);
  const [editingIds, setEditingIds] = useState<string[]>([]);
  const [showInfo, setShowInfo] = useState(false);
  const [showKept, setShowKept] = useState(false);
  const infoId = useId();
  const keptId = useId();
  const [mode, setMode] = useState<Mode>('SMART');
  const [updateTimes, setUpdateTimes] = useState(true);
  const [bufferMinutes, setBuffer] = useState(5);
  const [originId, setOrigin] = useState('');
  const [departureInput, setDeparture] = useState<string>();
  const [minutes, setMinutes] = useState<Record<string, string>>({});
  const boundary = remaining.findIndex(a => a.status !== 'PLANNED' || a.timeLocked || (!updateTimes && a.startTime));
  const choices = stayIds.length ? remaining.slice(0, 1) : boundary < 0 ? remaining : remaining.slice(0, Math.max(1, boundary));
  const origin = choices.find(a => a.id === originId) ?? choices[0];
  const departure = departureInput ?? (clock(origin?.endTime) || '08:00');
  const stops = remaining.filter(a => a !== origin);
  const incomplete = stops.filter(a => !a.endTime);
  const durations = Object.fromEntries(incomplete.map(a => [a.id, Number(minutes[a.id] ?? suggestedMinutes(a))]));
  const disabled = !departure || Object.values(durations).some(v => !Number.isInteger(v) || v < 1 || v > 1439);
  const { result, busy, error, submit, reset } = useOptimizedRoute(
    '/trip/' + day.tripId + '/plan/days/' + day.id + '/optimization',
    { revision: day.scheduleRevision, pins, stayIds, mode, updateTimes, bufferMinutes, departure, durations, startActivityId: origin?.id ?? '' },
    onSaved, onStale,
  );
  const comparison = result?.comparison;
  const problem = remaining.find(a => a.id === result?.problemId);
  const canApply = Boolean(result?.proposalToken);
  const enough = remaining.length >= 2;
  const locked = remaining.filter(a => a.timeLocked || (!updateTimes && a.startTime));
  const partial = Boolean(result?.omittedLegs);
  const preserved = remaining.filter(a => result?.preserved?.includes(a.id));
  const repairs = result
    ? partial ? (result.unresolved?.length ? remaining.filter(a => result.unresolved?.includes(a.id)) : preserved) : []
    : remaining.filter(a => editingIds.includes(a.id) || pins[a.id] || stayIds.includes(a.id) || (!a.location?.trim() && !a.pin));
  const adjust = () => {
    setEditingIds(repairs.map(a => a.id));
    setShowKept(false);
    reset();
  };
  const card = { bgcolor: 'background.paper', borderRadius: 'var(--app-radius-control)',
    border: partial ? 0 : 1, borderColor: 'divider' };
  const locations = repairs.length > 0 && <Stack spacing={1}>
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <LocationOnRounded color="primary" fontSize="small" />
      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{t('repair')}</Typography>
    </Stack>
    <Stack divider={<Divider />} sx={{ ...card, px: 1.5 }}>
      {repairs.map(a => {
        const stay = stayIds.includes(a.id);
        const pin = pins[a.id];
        const location = pin ? pin.label ?? t('pinnedPoint', {
          lat: pin.latitude.toFixed(5), lng: pin.longitude.toFixed(5),
        }) : a.location;
        return <Stack key={a.id} direction="row" spacing={1} sx={{ py: 1.25 }}>
          <LocationOnOutlined color="primary" sx={{ fontSize: 20, opacity: 0.75 }} />
          <Stack spacing={0.5} sx={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{a.title}</Typography>
            {location && (pin || location.trim() !== a.title.trim()) && <Typography variant="body2" color="text.secondary">{location}</Typography>}
            {a !== remaining[0] && <FormControlLabel labelPlacement="start" disableTypography
              sx={{ mx: 0, justifyContent: 'space-between', gap: 1 }}
              label={<Typography variant="body2" color="text.secondary">{t('stay')}</Typography>}
              control={<Switch size="small" disabled={busy} checked={stay}
                onChange={(_, value) => {
                  if (value) {
                    const next = { ...pins };
                    delete next[a.id];
                    setPins(next);
                    setOrigin(''); setDeparture(undefined);
                  }
                  setStayIds(value ? [...stayIds, a.id] : stayIds.filter(id => id !== a.id));
                  adjust();
                }} />} />}
            {!stay && <ActivityPinPicker compact destination={destination} pin={pin ?? a.pin} disabled={busy} onChange={(point, label) => {
              setPins({ ...pins, [a.id]: { ...point, label: label ?? (point === pin ? pin.label : undefined) } });
              adjust();
            }} />}
          </Stack>
        </Stack>;
      })}
    </Stack>
  </Stack>;
  const adjustOnly = Boolean(result && !canApply);
  const actions = <>
    <AppButton intent={adjustOnly ? "primary" : "text"} fullWidth={adjustOnly} disabled={busy} onClick={result ? adjust : onClose}>{t(result ? 'edit' : 'cancel')}</AppButton>
    {enough && (!result || canApply) && <AppButton disabled={busy || disabled} onClick={submit}>
      {t(busy ? 'working' : canApply ? partial ? 'applyPartial' : 'applyBtn' : 'preview')}
    </AppButton>}
  </>;
  return (
    <AppDialog open={open} onClose={onClose} closeDisabled={busy} mobilePresentation="sheet"
      paperSx={partial ? theme => {
        const palette = (theme.vars ?? theme).palette;
        const tint = (amount: number) => `color-mix(in srgb, ${palette.primary.main} ${amount}%, ${palette.background.paper})`;
        return {
          background: `linear-gradient(${tint(3)}, ${tint(9)})`,
          '& > .MuiDialogTitle-root, & > .MuiDialogContent-root': { bgcolor: 'transparent' },
          '& > .MuiDialogActions-root': { pt: 1.5, bgcolor: tint(3), borderTop: 1, borderColor: 'divider' },
        };
      } : undefined}
      title={t('title')} headerActions={<Box sx={{ flexShrink: 0, bgcolor: theme => `color-mix(in srgb, ${(theme.vars ?? theme).palette.primary.main} 10%, transparent)`, color: 'primary.main',
        fontSize: 13, fontWeight: 600, borderRadius: 10, px: 1.25, py: 0.5 }}>{t('day', { day: dayNumber })}</Box>} maxWidth="sm" actions={actions}>
      <Stack spacing={2}>
        {!enough ? <Alert severity="info">{t('TOO_FEW')}</Alert> : !result ? <>
          <AppSelect label={t('mode')} value={mode} disabled={busy} fullWidth mobilePresentation="dropdown"
            onChange={e => setMode(e.target.value as Mode)}
            options={(['SMART', 'FASTEST', 'SHORTEST'] as const).map(value => ({ value, label: t(value) }))} />
          <AppSelect label={t('origin')} value={origin.id} fullWidth mobilePresentation="dropdown"
            disabled={busy || choices.length < 2} options={choices.map(a => ({ value: a.id, label: a.title }))}
            onChange={e => { setOrigin(String(e.target.value)); setDeparture(undefined); }} />
          <Stack direction="row" spacing={1}>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <AppTimePicker label={t('departure')} value={departure} onChange={setDeparture}
                disabled={busy || (origin.status === 'PLANNED' && Boolean(origin.endTime))} />
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <AppSelect label={t('buffer')} fullWidth disabled={busy} value={bufferMinutes} mobilePresentation="dropdown"
                options={[0, 5, 10, 15].map(value => ({ value, label: t('minutes', { value }) }))}
                onChange={e => setBuffer(Number(e.target.value))} />
            </Box>
          </Stack>
          <Typography variant="caption" color="text.secondary">{t('car')}</Typography>
          <Box>
            <Stack direction="row" sx={{ alignItems: 'center' }}>
              <Typography component="label" htmlFor={infoId + '-switch'}>{t('update')}</Typography>
              <ClickAwayListener onClickAway={() => setShowInfo(false)}>
                <Tooltip arrow describeChild placement="top" title={t('updateHint')} open={showInfo}
                  disableTouchListener disableHoverListener onOpen={() => setShowInfo(true)} onClose={() => setShowInfo(false)}>
                  <ButtonBase disableRipple aria-label={t('updateInfo')} onClick={() => setShowInfo(value => !value)}
                    onBlur={() => setShowInfo(false)}
                    sx={{ width: 32, height: 32, color: 'text.secondary', '&.Mui-focusVisible': { outline: '2px solid currentColor' } }}>
                    <InfoOutlined sx={{ fontSize: 18 }} />
                  </ButtonBase>
                </Tooltip>
              </ClickAwayListener>
              <Switch id={infoId + '-switch'} sx={{ ml: 'auto' }} checked={updateTimes} disabled={busy} onChange={(_, value) => {
                setUpdateTimes(value); setOrigin(''); setDeparture(undefined);
              }} />
            </Stack>
          </Box>
          {!!locked.length && <Stack spacing={0.5}>
            <Typography variant="subtitle2">{t('fixed')}</Typography>
            {locked.map(a => <Stack key={a.id} direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <LockRoundedIcon sx={{ fontSize: 15 }} color="primary" />
              <Typography variant="body2">{range(a)} · {a.title}</Typography>
            </Stack>)}
          </Stack>}
          {locations}
          {!!incomplete.length && <Typography variant="body2">{t('duration')}</Typography>}
          {incomplete.map(a => <AppTextField key={a.id} fullWidth type="number" label={a.title}
            value={minutes[a.id] ?? suggestedMinutes(a)} disabled={busy}
            error={!(Number.isInteger(durations[a.id]) && durations[a.id] > 0 && durations[a.id] < 1440)}
            onChange={e => setMinutes({ ...minutes, [a.id]: e.target.value })} />)}
        </> : <>
          <Alert severity={partial ? 'warning' : canApply ? 'success' : result.status === 'UNCHANGED' ? 'info' : 'warning'}
            sx={{ borderRadius: 'var(--app-radius-control)', color: 'text.secondary',
              '& .MuiAlertTitle-root': { color: 'text.primary' }, '& .MuiAlert-message': { overflowWrap: 'anywhere' } }}>
            {partial && <AlertTitle sx={{ fontWeight: 700 }}>{t('omitted', { count: result.omittedLegs ?? 0 })}</AlertTitle>}
            {t(result.status, { name: problem?.title ?? '', value: comparison?.proposed.score.late ?? 0 })}
          </Alert>
          {partial && preserved.length > 0 && <Box sx={card}>
            <ButtonBase aria-expanded={showKept} aria-controls={keptId} onClick={() => setShowKept(!showKept)}
              sx={{ width: '100%', p: 1.5, gap: 1.25, borderRadius: 'inherit', textAlign: 'left' }}>
              <FormatListBulletedRounded color="primary" fontSize="small" />
              <Typography variant="subtitle2" sx={{ flex: 1 }}>{t('kept', { count: preserved.length })}</Typography>
              <ExpandMoreRounded sx={{ transform: showKept ? 'rotate(180deg)' : 'none' }} />
            </ButtonBase>
            <Collapse in={showKept} id={keptId}>
              <Stack spacing={1} sx={{ px: 1.5, pb: 1.5 }}>
                {preserved.map(a => <Typography key={a.id} variant="body2" sx={{ overflowWrap: 'anywhere' }}>
                  {[range(a), a.title].filter(Boolean).join(' · ')}
                </Typography>)}
              </Stack>
            </Collapse>
          </Box>}
          {locations}
          {!!Object.keys(pins).length && <Typography variant="caption">{t('savePin')}</Typography>}
          {!!stayIds.length && <Typography variant="caption">{t('stayInfo')}</Typography>}
          {comparison && !comparison.proposed.issue && <>
            <Stack direction="row" spacing={1}>
              {(['original', 'proposed'] as const).map(key => {
                const { score, issue } = comparison[key];
                return <Box key={key} sx={{ flex: 1, minWidth: 0, p: 1.5, bgcolor: 'action.hover', borderRadius: 'var(--app-radius-control)' }}>
                  <Typography variant="caption">{t(key)}</Typography>
                  {score.missing ? <Typography>{t('missing')}</Typography> : <>
                    <Typography sx={{ fontWeight: 700, color: key === 'proposed' ? 'primary.main' : 'text.primary' }}>{formatDistance(score.meters)}</Typography>
                    <Typography variant="body2">{t('travel', { value: score.travelMinutes })}</Typography>
                    <Typography variant="body2">{t('wait', { value: score.waitMinutes })}</Typography>
                    {issue && <Typography color="error" variant="caption">{t('conflict')}</Typography>}
                  </>}
                </Box>;
              })}
            </Stack>
            {!comparison.original.score.missing && <Typography variant="body2">
              {t('delta', { km: difference.format((comparison.proposed.score.meters - comparison.original.score.meters) / 1000),
                min: difference.format(comparison.proposed.score.travelMinutes - comparison.original.score.travelMinutes) })}
            </Typography>}
            {!partial && <Typography variant="subtitle2">{departure} · {origin.title}</Typography>}
            {comparison.proposed.visits.map(v => {
              const a = stops.find(item => item.id === v.id);
              if (!a) return null;
              const nextTime = v.start ? clock(v.start) + ' – ' + clock(v.end) : t('orderKept');
              return <Box key={v.id} sx={{ borderLeft: 2, borderColor: 'divider', pl: 1.5 }}>
                {partial && <Typography variant="caption" sx={{ display: "block" }}>{t('from', { name: remaining.find(a => a.id === v.fromId)?.title ?? '' })}</Typography>}
                <Typography variant="caption" color="text.secondary">{t('travel', { value: v.travel })} · {t('wait', { value: v.waitMinutes })}</Typography>
                <Typography sx={{ fontWeight: 600 }}>{a.timeLocked && <LockRoundedIcon sx={{ fontSize: 15 }} />} {a.title}</Typography>
                <Typography variant="body2">{!v.start || range(a) === nextTime ? nextTime : (range(a) || '—') + ' → ' + nextTime}</Typography>
              </Box>;
            })}
            <Typography variant="caption">{t(updateTimes ? 'saveTimes' : 'orderOnly')}</Typography>
          </>}
        </>}
        {error && <Alert severity="error">{t(error)}</Alert>}
      </Stack>
    </AppDialog>
  );
}
