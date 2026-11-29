'use client';

import { useState } from 'react';
import { Stack } from '@mui/material';
import { useTranslations } from 'next-intl';
import { AppBackHeader, AppPageContainer, AppSegmentedControl } from '@/base/components/ui';
import TemplateLibrary from '@/features/plan-template/components/TemplateLibrary';
import MyTemplates from '@/features/plan-template/components/MyTemplates';

export default function ProfileCollections() {
  const t = useTranslations('profile');
  const templates = useTranslations('planTemplate');
  const [collection, setCollection] = useState<'saved' | 'mine'>('saved');

  return (
    <AppPageContainer>
      <Stack spacing={2.5} useFlexGap sx={{ width: '100%', maxWidth: 1040, alignSelf: 'center', minWidth: 0 }}>
        <AppBackHeader title={t('collections')} backHref="/profile" backLabel={t('backToProfile')} titleAlign="left" />
        <AppSegmentedControl<'saved' | 'mine'>
          label={t('collections')}
          value={collection}
          onChange={setCollection}
          options={[
            { value: 'saved', label: templates('savedLibrary') },
            { value: 'mine', label: templates('mine') },
          ]}
        />
        <Stack role="region" aria-label={templates(collection === 'saved' ? 'savedLibrary' : 'mine')} sx={{ minWidth: 0 }}>
          {collection === 'saved' ? <TemplateLibrary savedOnly embedded /> : <MyTemplates embedded />}
        </Stack>
      </Stack>
    </AppPageContainer>
  );
}
