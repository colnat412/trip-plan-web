'use client';

import { useState } from 'react';
import { Stack } from '@mui/material';
import { useTranslations } from 'next-intl';
import { AppBackHeader, AppPageContainer, AppSegmentedControl } from '@/base/components/ui';
import TemplateLibrary from '@/features/plan-template/components/TemplateLibrary';
import MyTemplates from '@/features/plan-template/components/MyTemplates';
import AppPageLoadingProvider from '@/base/providers/AppPageLoadingProvider';
import { contentColumn } from '@/base/theme/content-layout';
import { PAGE_SPACING } from '@/base/theme/layout';

export default function ProfileCollections() {
  const t = useTranslations('profile');
  const templates = useTranslations('planTemplate');
  const [collection, setCollection] = useState<'saved' | 'mine'>('saved');

  return (
    <AppPageContainer>
      <AppBackHeader title={t('collections')} backHref="/profile" backLabel={t('backToProfile')} titleAlign="left" />
      <Stack useFlexGap sx={{ ...contentColumn, width: '100%', gap: PAGE_SPACING }}>
        <AppSegmentedControl<'saved' | 'mine'>
          sx={{ width: '100%', maxWidth: 480 }}
          label={t('collections')}
          value={collection}
          onChange={setCollection}
          options={[
            { value: 'saved', label: templates('savedLibrary') },
            { value: 'mine', label: templates('mine') },
          ]}
        />
        <Stack role="region" aria-label={templates(collection === 'saved' ? 'savedLibrary' : 'mine')} sx={{ ...contentColumn, p: { xs: 1.5, sm: 2.5 }, bgcolor: 'background.paper', borderRadius: 'var(--app-radius-panel)' }}>
          <AppPageLoadingProvider scope="section" variant="component">
            {collection === 'saved' ? <TemplateLibrary savedOnly embedded /> : <MyTemplates embedded />}
          </AppPageLoadingProvider>
        </Stack>
      </Stack>
    </AppPageContainer>
  );
}
