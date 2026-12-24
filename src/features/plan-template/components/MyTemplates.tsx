'use client';

import { DestinationMapButton } from '@/features/plan/components/ActivityPinPicker';
import { contentColumn } from '@/base/theme/content-layout';
import AppErrorState from '@/base/components/ui/AppErrorState';

import { AppPagination, AppLoadingState, AppEmptyState, AppBackHeader, AppButton, AppTextField } from '@/base/components/ui';
import { useState } from 'react';
import Link from '@/base/components/ui/AppLink';
import { Box, InputAdornment, Stack } from '@mui/material';
import Alert from '@/base/components/ui/AppAlert';
import PublishRoundedIcon from '@mui/icons-material/PublishRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import { compactSearchFieldSx } from '@/base/theme/control-density';
import { compactTouchTarget } from '@/base/theme/interactions';
import { useTranslations } from 'next-intl';

import useMyTemplates from '../hooks/useMyTemplates';
import { useUnpublishPlanTemplate } from '../hooks/usePlanTemplateMutation';
import MyTemplateCard from './MyTemplateCard';
interface MyTemplatesProps {
  embedded?: boolean;
}

const MyTemplates = ({ embedded = false }: MyTemplatesProps) => {
  const t = useTranslations('planTemplate');
  const profile = useTranslations('profile');
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const query = useMyTemplates({ page, search });
  const unpublish = useUnpublishPlanTemplate({
    onSuccess: async () => {
      await query.refetch();
    },
  });
  const currentData = query.error ? null : query.listing;
  return (
      <Stack spacing={2} sx={contentColumn}>
        {!embedded && <AppBackHeader
          backHref="/profile"
          backLabel={profile('backToProfile')}
          titleAlign="left"
          title={t('mine')}
        />}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
          <AppTextField size="small" variantType="search" value={search} placeholder={t('search')}
            onChange={event => { setSearch(event.target.value); setPage(1); }}
            slotProps={{ htmlInput: { maxLength: 200, 'aria-label': t('search') },
              input: { startAdornment: <InputAdornment position="start"><SearchRoundedIcon /></InputAdornment> } }}
            sx={{ ...compactSearchFieldSx, flex: 1, minWidth: 0 }} />
          <DestinationMapButton value={search} onChange={value => { setSearch(value); setPage(1); }} />
          <AppButton component={Link} href="/plan" intent="primary" size="small" startIcon={<PublishRoundedIcon />}
            sx={{ ...compactTouchTarget, height: 36, minHeight: 36, flexShrink: 0, px: 1.25, fontSize: 12,
              '&::before': { ...compactTouchTarget['&::before'], top: -4, bottom: -4 },
              '& .MuiButton-startIcon > *': { fontSize: 16 } }}>
            {t('publishNew')}
          </AppButton>
        </Box>
        {query.error && (
          <AppErrorState status={query.error.status} onRetry={() => query.refetch()} compact />
        )}
        {(query.isDebouncing || query.isLoading || (query.isStale && !query.error)) && <AppLoadingState local={embedded} />}
        {currentData?.content.length === 0 && (
          <AppEmptyState title={t(search.trim() ? 'emptySearch' : 'emptyMine')} />
        )}
        {unpublish.error && (
          <Alert severity="error" onClose={unpublish.clearError}>
            {t('unpublishError')}
          </Alert>
        )}
        {!!currentData?.content.length && <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, minWidth: 0 }}>
          {currentData?.content.map((item) => (
            <Box key={item.id} sx={{ minWidth: 0, display: 'flex', flex: {
              xs: '0 0 100%', sm: '0 0 calc((100% - 16px) / 2)',
              lg: embedded ? '0 0 calc((100% - 16px) / 2)' : '0 0 calc((100% - 32px) / 3)',
              xl: '0 0 calc((100% - 48px) / 4)',
            } }}>
              <MyTemplateCard template={item} isUnpublishing={unpublish.isPending} onUnpublish={unpublish.mutate} />
            </Box>
          ))}
        </Box>}
        {(currentData?.totalPages ?? 0) > 1 && (
          <AppPagination
            page={page}
            count={currentData!.totalPages}
            onChange={(_, value) => setPage(value)}
          />
        )}
      </Stack>
  );
};
export default MyTemplates;
