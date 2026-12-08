'use client';

import { Box, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';

export const IOS_INSTALL_STEPS = ['share', 'home', 'confirm'] as const;

// Coordinates refer to the original 1242 × 2688 screenshots.
// The SVG viewport crops the 132px status bar without changing the source files.
const HIGHLIGHTS = {
  share: { x: 555, y: 2460, width: 130, height: 120 },
  home: { x: 80, y: 1590, width: 1080, height: 140 },
  confirm: { x: 1020, y: 205, width: 180, height: 85 },
} as const;

interface IOSInstallGuideProps { activeStep: number }

const IOSInstallGuide = ({ activeStep }: IOSInstallGuideProps) => {
  const t = useTranslations('pwa');
  const step = IOS_INSTALL_STEPS[activeStep];

  return (
    <Stack spacing={1.5} sx={{ minWidth: 0 }}>
      <Stack direction="row" spacing={0.75} aria-hidden="true">
        {IOS_INSTALL_STEPS.map((item, index) => (
          <Box key={item} sx={{ flex: 1, height: 4, borderRadius: 'var(--app-radius-pill)', bgcolor: index <= activeStep ? 'primary.main' : 'action.selected' }} />
        ))}
      </Stack>
      <Stack spacing={0.5} aria-live="polite" aria-atomic="true">
        <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>
          {t('guide.step', { current: activeStep + 1, total: IOS_INSTALL_STEPS.length })}
        </Typography>
        <Typography component="h3" sx={{ fontSize: 14, fontWeight: 600, overflowWrap: 'anywhere' }}>{t(`guide.${step}.title`)}</Typography>
        <Typography sx={{ fontSize: 13, color: 'text.secondary', overflowWrap: 'anywhere' }}>{t(`guide.${step}.hint`)}</Typography>
      </Stack>
      <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 'var(--app-radius-card)', overflow: 'hidden', bgcolor: 'background.paper', color: 'primary.main' }}>
        <svg
          key={step}
          viewBox="0 132 1242 2556"
          role="img"
          aria-label={t(`guide.${step}.alt`)}
          style={{ display: 'block', width: '100%', height: 'auto', maxHeight: '52svh' }}
        >
          <image href={`/pwa/install/ios-${step}.jpg`} width="1242" height="2688" />
          <rect
            {...HIGHLIGHTS[step]}
            rx="20"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="6"
          />
        </svg>
      </Box>
      <Typography sx={{ fontSize: 12, color: 'text.secondary', overflowWrap: 'anywhere' }}>{t('guide.note')}</Typography>
    </Stack>
  );
};

export default IOSInstallGuide;
