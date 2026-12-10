'use client';

import { Box, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useId } from 'react';

export const IOS_INSTALL_STEPS = ['share', 'home', 'confirm'] as const;

// Keep the full content below the 132px iOS status bar; cover address fields.
const SCREENSHOTS = {
  share: {
    highlight: { x: 555, y: 2460, width: 130, height: 120 },
    address: { x: 400, y: 2330, width: 460, height: 100 },
  },
  home: {
    highlight: { x: 80, y: 1400, width: 1080, height: 130 },
    address: { x: 280, y: 290, width: 390, height: 60 },
  },
  confirm: {
    highlight: { x: 1020, y: 205, width: 180, height: 85 },
    address: { x: 260, y: 545, width: 950, height: 90 },
  },
} as const;

interface IOSInstallGuideProps { activeStep: number }

const IOSInstallGuide = ({ activeStep }: IOSInstallGuideProps) => {
  const t = useTranslations('pwa');
  const blurId = useId();
  const step = IOS_INSTALL_STEPS[activeStep];
  const screenshot = SCREENSHOTS[step];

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
      <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 'var(--app-radius-card)', overflow: 'hidden', bgcolor: 'background.paper', color: '#DC2626' }}>
        <svg
          key={step}
          viewBox="0 132 1242 2556"
          role="img"
          aria-label={t(`guide.${step}.alt`)}
          style={{ display: 'block', width: '100%', height: 'auto', maxHeight: '52svh' }}
        >
          {step === 'home' && <defs>
            <filter id={blurId}>
              <feGaussianBlur stdDeviation="18" />
            </filter>
            <clipPath id={`${blurId}-section`}>
              <rect x="0" y="1560" width="1242" height="1128" />
            </clipPath>
          </defs>}
          <image href={`/pwa/install/ios-${step}.png`} width="1242" height="2688" />
          {step === 'home' && <g clipPath={`url(#${blurId}-section)`}>
            <image href="/pwa/install/ios-home.png" width="1242" height="2688" filter={`url(#${blurId})`} />
          </g>}
          <rect {...screenshot.address} rx="12" fill="#FFFFFF" />
          <rect
            {...screenshot.highlight}
            rx="20"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            vectorEffect="non-scaling-stroke"
          />
          <rect
            {...screenshot.highlight}
            rx="20"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </Box>
      <Typography sx={{ fontSize: 12, color: 'text.secondary', overflowWrap: 'anywhere' }}>{t('guide.note')}</Typography>
    </Stack>
  );
};

export default IOSInstallGuide;
