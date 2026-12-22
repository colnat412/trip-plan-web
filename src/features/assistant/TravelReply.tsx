import { useEffect, useEffectEvent, useState } from 'react';
import { Stack, Typography } from '@mui/material';
import { useLocale, useTranslations } from 'next-intl';
import { axiosPost, normalizeApiError } from '@/base/api';
import { AppButton, AppSelect } from '@/base/components/ui';
import AppMascot from '@/base/components/ui/AppMascot';
import { places, travelPlace, travelTopic } from './commands';

export default function TravelReply({ question, onAnswer }: { question: string; onAnswer: (text: string) => void }) {
  const t = useTranslations('assistant');
  const locale = useLocale();
  const [place, setPlace] = useState(() => travelPlace(question));
  const topic = travelTopic(question);
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState('');
  const complete = useEffectEvent(onAnswer);

  useEffect(() => {
    if (!place) return;
    const controller = new AbortController();
    // Defer dispatch until the effect is committed, including Strict Mode replay.
    const frame = requestAnimationFrame(async () => {
      try {
        const result = await axiosPost<{ answer: string }>('/assistant/travel', { place, topic, locale },
          { signal: controller.signal, timeout: 32000 });
        if (!controller.signal.aborted) complete(result.answer);
      } catch (cause) {
        if (!controller.signal.aborted) setError(t(normalizeApiError(cause).status === 429 ? 'limit' : 'error'));
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      controller.abort();
    };
  }, [place, topic, locale, attempt, t]);

  if (!place) return <Stack spacing={1.5} useFlexGap>
    <Typography variant="body2">{t('where')}</Typography>
    <AppSelect label={t('place')} value="" mobilePresentation="dropdown"
      options={Object.entries(places).map(([value, label]) => ({ value, label }))}
      onChange={event => setPlace(event.target.value as keyof typeof places)} />
  </Stack>;
  if (error) return <Stack>
    <Typography role="alert" color="error">{error}</Typography>
    <AppButton intent="text" onClick={() => { setError(''); setAttempt(n => n + 1); }}>{t('retry')}</AppButton>
  </Stack>;
  return <Stack role="status" direction="row" sx={{ alignItems: 'center', gap: 1 }}>
    <AppMascot size={44} mood="run" />
    <Typography color="text.secondary">{t('busy')}</Typography>
  </Stack>;
}
