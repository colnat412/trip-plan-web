'use client';

import Link from '@/base/components/ui/AppLink';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { AppCard } from '@/base/components/ui';
import { TemplateSaveButton } from './TemplateSaveControls';
import { safeHttpUrl } from '@/base/utils';
import { DEFAULT_TRAVEL_IMAGE } from '@/base/constants/media';
import type { TemplateCardData } from '../types';

interface TemplateCardProps {
  template: TemplateCardData;
  compact?: boolean;
}

const TemplateCard = ({
  template,
  compact = false,
}: TemplateCardProps) => {
  const router = useRouter();
  const t = useTranslations('planTemplate');
  const coverUrl = safeHttpUrl(template.coverUrl) ?? DEFAULT_TRAVEL_IMAGE;
  const href = `/templates/${template.id}`;

  return (
    <AppCard
      component="article"
      variant="transparent"
      onClick={(event) => {
        // The native link handles text clicks; the surrounding image also opens the template.
        if (!(event.target as HTMLElement).closest('a, button, [data-template-save]')) {
          router.push(href);
        }
      }}
      sx={(theme) => ({
        minWidth: 0,
        height: '100%',
        p: { xs: 0, sm: 0 },
        borderRadius: 'var(--app-radius-card)',
        overflow: 'hidden',
        cursor: 'pointer',
        WebkitTapHighlightColor: 'transparent',
        color: theme.palette.common.white,
        backgroundColor: theme.palette.common.black,
        backgroundImage: `linear-gradient(180deg, ${alpha(theme.palette.common.black, 0.1)} 0%, ${alpha(theme.palette.common.black, 0.18)} 40%, ${alpha(theme.palette.common.black, 0.85)} 100%), url(${JSON.stringify(coverUrl)})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        border: '1px solid',
        borderColor: 'divider',
        '&:hover, &:focus-within': { borderColor: 'primary.light' },
        '@media (forced-colors: active)': {
          backgroundImage: 'none',
          backgroundColor: 'Canvas',
          color: 'CanvasText',
          borderColor: 'CanvasText',
        },
      })}
      contentSx={{
        display: 'flex', flexDirection: 'column', height: '100%',
        minHeight: compact ? 176 : { xs: 196, sm: 232 },
      }}
    >
      <Box data-template-save sx={{ display: 'flex', justifyContent: 'flex-end', p: 0.5 }}>
        <TemplateSaveButton id={template.id} iconOnly onImage compact={compact} showCount likeCount={template.likeCount} />
      </Box>
      <Box
        component={Link}
        href={href}
        sx={{
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          flex: 1, minWidth: 0, gap: compact ? 0.5 : 0.75, p: compact ? 1.25 : 1.5,
          color: 'inherit', textDecoration: 'none',
          WebkitTapHighlightColor: 'transparent',
          '&:focus-visible': { outline: '3px solid', outlineColor: 'primary.light', outlineOffset: -3 },
        }}
      >
        <Typography
          component={compact ? 'h3' : 'h2'}
          title={template.title}
          sx={{
            fontSize: compact ? '14px' : { xs: '14px', sm: '16px' }, fontWeight: 700, lineHeight: 1.3,
            color: 'inherit', overflowWrap: 'anywhere',
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}
        >
          {template.title}
        </Typography>
        {template.sourceType === 'ADMIN' && <Typography component="span" sx={{ fontSize: 10, fontWeight: 600, color: 'inherit' }}>{t('recommended')}</Typography>}
        <Typography sx={{ fontSize: '12px', lineHeight: 1.4, color: 'inherit', overflowWrap: 'anywhere' }}>
          {t('durationNightsLabel', { days: template.durationDays, nights: Math.max(0, template.durationDays - 1) })}
        </Typography>
      </Box>
    </AppCard>
  );
};

export default TemplateCard;
