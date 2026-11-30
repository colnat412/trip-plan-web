'use client';

import React from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';

import AppSelect from '../ui/AppSelect';
import AppPagination from '../ui/AppPagination';
import type { AppTablePaginationProps } from './types';

const AppTablePagination = ({
  page,
  surface = 'card',
  pageSize,
  totalCount,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [5, 10, 20, 50],
}: AppTablePaginationProps) => {
  const t = useTranslations('table');

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  const sizeOptions = pageSizeOptions.map((size) => ({
    value: size,
    label: String(size),
  }));

  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: 'center',
        justifyContent: onPageSizeChange ? 'space-between' : 'center',
        gap: { xs: 1.25, sm: 2 },
        px: { xs: 1.5, sm: 2 },
        py: 1.25,
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: surface === 'plain' ? 'transparent' : 'background.paper',
        color: 'text.secondary',
      }}
    >
      {onPageSizeChange && <Stack
        direction="row"
        spacing={0.75}
        sx={{
          alignItems: 'center',
          justifyContent: { xs: 'center', sm: 'flex-start' },
          width: { xs: '100%', sm: 'auto' },
          flexWrap: 'wrap',
          gap: 1,
        }}
      >
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                fontSize: '12px',
                fontWeight: 600,
                display: { xs: 'none', md: 'inline' },
                whiteSpace: 'nowrap',
              }}
            >
              {t('rowsPerPage')}
            </Typography>
            <AppSelect
              variantType="compact"
              label={t('rowsPerPage')}
              value={pageSize}
              options={sizeOptions}
              onChange={(e) => {
                onPageSizeChange(Number(e.target.value));
                onPageChange(0);
              }}
              sx={{ minWidth: 95 }}
            />
      </Stack>}

      <AppPagination
        count={totalPages}
        page={page + 1}
        onChange={(_, newPage) => onPageChange(newPage - 1)}
        color="primary"
        shape="rounded"
        size="small"
      />
    </Box>
  );
};

export default AppTablePagination;
