'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Box, ButtonBase, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import SendRounded from '@mui/icons-material/SendRounded';
import AddRounded from '@mui/icons-material/AddRounded';
import RestartAltRounded from '@mui/icons-material/RestartAltRounded';
import { AppButton, AppCard, AppDialog, AppTextArea } from '@/base/components/ui';
import AppTripSwitcher from '@/base/components/layout/AppTripSwitcher';
import { formatDateRange } from '@/base/utils';
import type { Trip } from '@/features/trip/types';
import AppMascot from '@/base/components/ui/AppMascot';
import { waitForMobileOverlayHistory } from '@/base/hooks/use-mobile-overlay-back';
import { useTripContext } from '@/features/trip/context/TripContext';
import { useUserContext } from '@/features/user/context/UserContext';
import { commands, guideTopic, keys, normalize, resolve, travelPlace, type Command } from './commands';
import TripReply from './TripReply';
import AssistantLauncher from './AssistantLauncher';
import TravelReply from './TravelReply';

type Turn = { id: number; question: string; display?: string; intent: ReturnType<typeof resolve>; answer?: string };
const shortcuts: Command[] = ['expense', 'budget', 'split', 'plan', 'guide'];
const guides = ['create', 'members', 'plan', 'expense', 'split'] as const;

export default function AssistantHost() {
  const { user } = useUserContext();
  const { activeTrip, selectedTripError, error } = useTripContext();
  if (!user) return null;
  return <Assistant key={[user.id, activeTrip?.id, selectedTripError?.status, error?.status].join(':')} userId={String(user.id)} />;
}

function Assistant({ userId }: { userId: string }) {
  const t = useTranslations('assistant');
  const router = useRouter();
  const { activeTrip, selectTrip, openCreateTrip, openMembers, selectedTripError, error } = useTripContext();
  const [selected, setSelected] = useState<Trip | null>(null);
  const trip = selectedTripError || error ? null : selected ?? activeTrip;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);
  const last = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const latest = turns.at(-1);
  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => last.current?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, [latest, open]);
  function reset() {
    setTurns([]);
    setDraft('');
  }
  function startChat() {
    reset();
    input.current?.focus();
  }
  function send(value: string, display?: string) {
    const question = value.trim();
    if (!question) return;
    const resolved = resolve(question);
    const followUp = latest?.intent === 'explore' && !latest.answer && !travelPlace(latest.question)
      && resolved === 'unknown' && travelPlace(question);
    const intent = followUp ? 'explore' : resolved;
    if (intent === 'new') return reset();
    setTurns(previous => [...previous.slice(-19), { id: (previous.at(-1)?.id ?? 0) + 1, question: followUp ? latest.question + " " + question : question, display: followUp ? question : display, intent }]);
    setDraft('');
  }
  function selectCommand(key: Command) {
    if (key === 'new') return reset();
    send('/' + key, t(`questions.${key}`));
  }
  async function leave(action: () => void) {
    flushSync(() => setOpen(false));
    await waitForMobileOverlayHistory();
    action();
  }
  const go = (path: string) => void leave(() => router.push(path));
  const questionRow = (key: string, label: string, onClick: () => void) => (
    <ButtonBase key={key} onClick={onClick} sx={{
      width: '100%', minHeight: 48, gap: 1, px: 1.5, py: 1, textAlign: 'left',
      justifyContent: 'space-between', color: 'text.primary',
      '&:not(:last-child)': { borderBottom: 1, borderColor: 'divider' },
      '&:hover': { bgcolor: 'action.hover' },
      '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 },
    }}>
      <Typography component="span" sx={{ fontSize: 14, fontWeight: 500 }}>{label}</Typography>
      <ArrowForwardRounded color="primary" sx={{ fontSize: 18, flexShrink: 0 }} />
    </ButtonBase>
  );
  const suggestions = (items: Command[]) => <AppCard variant="outlined" sx={{ width: '100%', p: { xs: 0, sm: 0 } }}>
    {items.map(key => key !== 'new' && questionRow(key, t(`questions.${key}`), () => selectCommand(key)))}
  </AppCard>;
  const choose = <AppButton intent="text" onClick={() => go('/trips')}>{t('choose')}</AppButton>;
  function reply(turn: Turn) {
    const { intent, question, answer } = turn;
    if (intent === 'sovereignty') return <Typography>{t('sovereignty')}</Typography>;
    if (answer) return <TravelAnswer text={answer} />;
    if (intent === 'help' || intent === 'unknown') return <>
      <Typography>{t(intent)}</Typography>{suggestions(intent === 'help' ? keys.filter(key => key !== 'new' && key !== 'help') : shortcuts)}
    </>;
    if (intent === 'members' || intent === 'create' || intent === 'guide') {
      const q = normalize(question);
      const item = intent !== 'guide' ? intent : guideTopic(q);
      if (!item) return <><Typography>{t('guidePrompt')}</Typography>
        <Stack>{guides.map(key => {
          const label = t(`questions.${key}Guide`);
          return questionRow(key, label, () => send('/guide ' + t(key), label));
        })}</Stack></>;
      if (item === 'plan' || item === 'expense') {
        const routes = item === 'plan' ? ['plan', 'explore', 'home'] as const : ['expense', 'plan'] as const;
        return <Stack useFlexGap sx={{ gap: 1.5 }}>
          {routes.map(route => {
            const path = { plan: '/plan', explore: '/explore', expense: '/expenses', home: '/overview' }[route];
            const label = route === 'home' ? t('home') : t(route);
            const body = route === 'explore' ? t('exploreGuide') : route === 'home' ? t('homeGuide') :
              route === 'expense' ? t('expenseGuide') : item === 'expense' ? t('recordGuide') : t('planGuide');
            return <Stack key={route} useFlexGap sx={{ gap: 0.5 }}>
              <Typography sx={{ fontWeight: 700 }}>{label}</Typography>
              <Typography variant="body2">{body}</Typography>
              {trip && <ButtonBase data-liquid-skip onClick={() => go(route === 'explore' ? path :
                path + '?tripId=' + encodeURIComponent(String(trip.id)))}
                sx={{ alignSelf: 'flex-start', minHeight: 44, gap: 0.5, color: 'primary.main', fontSize: 13,
                  fontWeight: 600, '&.Mui-focusVisible': { outline: '2px solid' } }}>
                {t('open', { name: label })}<ArrowForwardRounded sx={{ fontSize: 16 }} />
              </ButtonBase>}
            </Stack>;
          })}
          {!trip && choose}
        </Stack>;
      }
      return <><Typography>{t(`${item}Guide`)}</Typography>
        {item !== 'create' && !trip ? choose : <AppButton intent="text" onClick={() => {
          if (item === 'create') void leave(openCreateTrip);
          else if (item === 'members') void leave(() => {
            if (trip) selectTrip(trip.id);
            openMembers(false);
          });
          else go('/settlement' + '?tripId=' + encodeURIComponent(String(trip?.id)));
        }}>{t(item)}</AppButton>}</>;
    }
    if (intent === 'explore') return <TravelReply question={question}
      onAnswer={text => setTurns(old => old.map(row => row.id === turn.id ? { ...row, answer: text } : row))} />;
    if (!trip) return <><Typography>{t('noTrip')}</Typography>{choose}</>;
    const day = normalize(question).match(/(?:ngay|day|\/plan|\/lich-trinh)\s+(\d+)/)?.[1];
    return <TripReply trip={trip} command={intent} day={day ? Number(day) : undefined} userId={userId} go={go} />;
  }
  const prefix = normalize(draft);
  const matching = /^\/\S*$/.test(prefix) ? keys.filter(key => commands[key].some(name => name.startsWith(prefix.slice(1)))) : [];
  return <>
    <AssistantLauncher onOpen={() => setOpen(true)} />
    <AppDialog open={open} onClose={() => setOpen(false)} mobilePresentation="screen" surface="liquid"
      title={t('title')} titleAlign="left" maxWidth="sm" contentScroll="children" paperSx={{ height: { sm: 'min(760px, 88dvh)' } }}
      headerActions={<Stack direction="row" useFlexGap sx={{ gap: 1, flexShrink: 0, '& .MuiIconButton-root': { width: 44, height: 44 } }}>
        <Tooltip title={t('reset')}>
          <IconButton aria-label={t('reset')} onClick={reset} sx={{ color: 'text.secondary' }}>
            <RestartAltRounded fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title={t('new')}>
          <IconButton data-liquid-button="primary" color="primary" aria-label={t('new')}
            onClick={startChat}><AddRounded /></IconButton>
        </Tooltip>
      </Stack>}
      actions={<Stack sx={{ width: '100%', gap: 1 }}>
        {!!matching.length && <Stack sx={{ maxHeight: '25dvh', overflowY: 'auto' }}>
          {matching.map(key => <AppButton key={key} intent="text" sx={{ justifyContent: 'flex-start' }}
            onClick={() => selectCommand(key)}>/{commands[key].find(name => name.startsWith(prefix.slice(1)))} · {t(key)}</AppButton>)}
        </Stack>}
        <Typography variant="caption" align="center" color="text.secondary" sx={{ fontSize: 11, lineHeight: 1.4 }}>
          {t('verify')}
        </Typography>
        <Stack component="form" direction="row" onSubmit={event => { event.preventDefault(); send(draft); }}
          sx={{ alignItems: 'center', gap: 0.5, minWidth: 0 }}>
          <IconButton aria-label={t('help')} sx={{ width: 44, height: 44 }} onClick={() => {
            setDraft(value => value === '/' ? '' : value.startsWith('/') ? value : '/' + value);
            input.current?.focus();
          }}>/</IconButton>
          <AppTextArea inputRef={input} size="small" minRows={1} maxRows={4} placeholder={t('hint')} value={draft}
            sx={{
              minWidth: 0,
              '& .MuiOutlinedInput-root': { minHeight: 40, px: 1.25, py: 1 },
              '& textarea.MuiInputBase-input': { p: 0, lineHeight: 1.4, fontSize: { xs: 16, sm: 14 } },
            }}
            slotProps={{ htmlInput: { maxLength: 800, 'aria-label': t('hint') } }}
            onChange={event => setDraft(event.target.value)}
            onKeyDown={event => {
              if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                send(draft);
              }
            }} />
          <AppButton round type="submit" disabled={!draft.trim()} aria-label={t('send')} sx={{ width: 44, minWidth: 44, height: 44, p: 0 }}>
            <SendRounded fontSize="small" />
          </AppButton>
        </Stack>
      </Stack>}>
      {trip && <AppTripSwitcher
        description={formatDateRange(trip.startDate, trip.endDate)}
        selection={{ trip, onSelect: nextTrip => {
          if (String(nextTrip.id) !== String(trip.id)) setTurns([]);
          setSelected(nextTrip);
        } }}
      />}
      <Stack role="log" aria-label={t('title')} useFlexGap sx={{ flex: 1, minHeight: 0, overflowY: 'auto', gap: 2, p: 1, overflowWrap: 'anywhere' }}>
        {!turns.length && <Stack useFlexGap sx={{ alignItems: 'center', gap: 1.5, py: 2 }}>
          <AppMascot size={80} /><Typography variant="h6">{t('welcome')}</Typography>
          <Typography align="center" color="text.secondary">{t('intro')}</Typography>{suggestions(trip ? shortcuts : ['guide', 'explore', 'help'])}
        </Stack>}
        {turns.map(turn => <Stack key={turn.id} ref={turn === latest ? last : null} useFlexGap sx={{ gap: 1, flexShrink: 0 }}>
          <Box sx={{ alignSelf: 'flex-end', maxWidth: '88%', bgcolor: 'primary.main', color: 'primary.contrastText',
            borderRadius: 'var(--app-radius-card)', px: 1.75, py: 1, whiteSpace: 'pre-wrap' }}>{turn.display ?? turn.question}</Box>
          <Stack direction="row" useFlexGap sx={{ alignItems: 'flex-start', gap: 0.5 }}>
            {(turn.intent !== 'explore' || turn.answer) &&
              <AppMascot size={36} mood={turn.intent === 'unknown' ? 'not_found' : turn.answer ? 'success' : 'welcome'} />}
            <AppCard variant="outlined" sx={{ minWidth: 0, flex: 1, p: { xs: 1.5, sm: 2 } }}>
              {open && <ExpandableReply>{reply(turn)}</ExpandableReply>}
            </AppCard>
          </Stack>
        </Stack>)}
      </Stack>
    </AppDialog>
  </>;
}

function TravelAnswer({ text }: { text: string }) {
  const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
  const options = lines.map(line => line.match(/^(.{1,70}?) [–—-] (.+)$/));
  if (options.length && options.every(item => item !== null)) {
    return <Stack component="ul" useFlexGap sx={{ listStyle: 'none', p: 0, m: 0, gap: 1.25 }}>
      {options.map(([line, name, reason], index) => <Box component="li" key={line + index}>
        <Typography sx={{ fontSize: 14, fontWeight: 700 }}>{name}</Typography>
        <Typography variant="body2" color="text.secondary">{reason}</Typography>
      </Box>)}
    </Stack>;
  }
  return <Typography sx={{ whiteSpace: 'pre-line' }}>{text}</Typography>;
}

const previewHeight = 200;

function ExpandableReply({ children }: { children: ReactNode }) {
  const t = useTranslations('assistant');
  const content = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [long, setLong] = useState(false);

  useEffect(() => {
    const node = content.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      setLong(entry.contentRect.height > previewHeight);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const collapsed = long && !expanded;
  return <Stack useFlexGap sx={{ gap: 0.5 }}>
    <Box sx={collapsed ? {
      maxHeight: previewHeight, overflow: 'clip',
      maskImage: 'linear-gradient(black calc(100% - 24px), transparent)',
    } : undefined}>
      <Stack ref={content} useFlexGap sx={{ gap: 1 }} onFocusCapture={event => {
        if (collapsed && event.target.getBoundingClientRect().bottom >
          event.currentTarget.getBoundingClientRect().top + previewHeight - 24) setExpanded(true);
      }}>{children}</Stack>
    </Box>
    {long && <ButtonBase disableRipple data-liquid-skip aria-expanded={expanded}
      sx={{ alignSelf: 'center', minHeight: 44, gap: 0.5, color: 'primary.main', fontSize: 13,
        fontWeight: 600, '&.Mui-focusVisible': { outline: '2px solid', outlineOffset: 2 } }}
      onClick={() => {
        setExpanded(!expanded);
        if (expanded) requestAnimationFrame(() => content.current?.parentElement?.scrollIntoView({ block: 'nearest' }));
      }}>
      {t(expanded ? 'less' : 'more')}
      <ExpandMoreRounded sx={{ fontSize: 18, transform: expanded ? 'rotate(180deg)' : undefined }} />
    </ButtonBase>}
  </Stack>;
}
