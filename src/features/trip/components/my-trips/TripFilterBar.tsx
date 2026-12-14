'use client';

import React from 'react';
import {
  Box,
  IconButton,
  InputAdornment,
  Stack,
  Typography,
} from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import ClearRoundedIcon from '@mui/icons-material/ClearRounded';
import GridViewRoundedIcon from '@mui/icons-material/GridViewRounded';
import TableRowsRoundedIcon from '@mui/icons-material/TableRowsRounded';
import { useTranslations } from 'next-intl';

import {
  AppSegmentedControl,
  AppSelect,
  type AppSelectOption,
  AppTextField,
  AppFilterChipGroup,
  type TableSortState,
} from '@/base/components/ui';
import { getDestinationFilterOptions } from '../../utils/destination-filter-options';
import { compactFilterChipSx } from '@/base/theme/control-density';

export interface TripFilterValues {
  search: string;
  destination: string;
  status: string;
  currency: string;
}

export interface TripFilterBarProps {
  filters: TripFilterValues;
  currencies: string[];
  visitedDestinations: string[];
  onFilterChange: (patch: Partial<TripFilterValues>) => void;
  sort: TableSortState | null;
  onSortChange: (sort: TableSortState | null) => void;
  viewMode: 'grid' | 'table';
  onViewModeChange: (mode: 'grid' | 'table') => void;
}

const TripFilterBar = ({
  filters, currencies, visitedDestinations,
  onFilterChange,
  sort,
  onSortChange,
  viewMode,
  onViewModeChange,
}: TripFilterBarProps) => {
  const t = useTranslations('myTrips');
  const navigation = useTranslations('navigation');

  const { search, destination, currency } = filters;

  const currencyOptions: AppSelectOption[] = [
    { value: '', label: t('all') },
    ...currencies.map((code) => ({ value: code, label: code })),
  ];

  const sortOptions: AppSelectOption[] = [
    { value: 'newest', label: t('sortNewest') },
    { value: 'oldest', label: t('sortOldest') },
    { value: 'nameAsc', label: t('sortName') },
    { value: 'destinationAsc', label: t('sortDestination') },
  ];

  const quickTagOptions = getDestinationFilterOptions(visitedDestinations, destination);

  const getSortSelectValue = () => {
    if (!sort) return 'newest';
    if (sort.columnId === 'createdAt' && sort.direction === 'asc')
      return 'oldest';
    if (sort.columnId === 'name' && sort.direction === 'asc') return 'nameAsc';
    if (sort.columnId === 'destination' && sort.direction === 'asc')
      return 'destinationAsc';
    return 'newest';
  };

  const handleSortChange = (val: string) => {
    if (!val || val === 'newest') {
      onSortChange(null);
    } else if (val === 'oldest') {
      onSortChange({ columnId: 'createdAt', direction: 'asc' });
    } else if (val === 'nameAsc') {
      onSortChange({ columnId: 'name', direction: 'asc' });
    } else if (val === 'destinationAsc') {
      onSortChange({ columnId: 'destination', direction: 'asc' });
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, flexWrap: 'wrap', gap: 1 }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          gap: 1,
          alignItems: 'center',
          flex: { md: '1 1 360px' }, minWidth: 0,
        }}
      >
        <AppTextField
          value={search}
          onChange={(e) => onFilterChange({ search: e.target.value })}
          placeholder={t('filterNamePlaceholder')}
          size="small"
          variantType="search"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon
                    sx={{ color: 'text.secondary', fontSize: 18 }}
                  />
                </InputAdornment>
              ),
              endAdornment: search ? (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() => onFilterChange({ search: '' })}
                    edge="end"
                    aria-label={navigation('clearSearch')}
                    sx={{ p: 0.5, width: 44, height: 44 }}
                  >
                    <ClearRoundedIcon sx={{ fontSize: 15 }} />
                  </IconButton>
                </InputAdornment>
              ) : null,
            },
          }}
          sx={{
            flex: 1, minWidth: 0,
            '& .MuiOutlinedInput-root.MuiInputBase-root': {
              height: 36, minHeight: 36, fontSize: { xs: 13, sm: 13 },
              '&.MuiInputBase-adornedStart': { paddingLeft: '10px' },
              '& .MuiInputAdornment-positionStart .MuiSvgIcon-root': { fontSize: 16 },
            },
            '& .MuiOutlinedInput-input': { fontSize: { xs: 13, sm: 13 } },
          }}
        />

        <AppSelect
          variantType="filter"
          label={t('allCurrencies')}
          value={currency}
          options={currencyOptions}
          onChange={(e) =>
            onFilterChange({ currency: String(e.target.value ?? '') })
          }
          sx={{
            width: { xs: 104, sm: 128, md: 144 }, minWidth: 0, flexShrink: 0,
            height: 36, minHeight: 36, fontSize: 12,
            '& .MuiSelect-select': { fontSize: 12 },
            '& .MuiSelect-icon': { fontSize: 16 },
          }}
        />
      </Box>

      {quickTagOptions.length > 0 && <AppFilterChipGroup
        label={t('quickDestinations')}
        options={quickTagOptions}
        value={destination}
        onChange={(dest) => onFilterChange({ destination: dest })}
        allLabel={t('all') || 'Tất cả'}
        showAll
        chipSx={compactFilterChipSx}
        sx={{
          py: 0.75,
          minWidth: 0,
          width: '100%', order: { xs: 0, md: 2 },
          '& .MuiChip-root': { maxWidth: 160 },
          '& .MuiChip-label': { minWidth: 0 },
        }}
      />}

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: 1,
          flexShrink: 0,
        }}
      >
        <Stack
          direction="row"
          spacing={1}
          sx={{
            alignItems: 'center',
            justifyContent: 'flex-end',
          }}
        >
          <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                fontWeight: 600,
                fontSize: '12px',
                display: { xs: 'none', sm: 'inline' },
              }}
            >
              {t('sortBy')}
            </Typography>
            <AppSelect
              variantType="compact"
              label={t('sortBy')}
              value={getSortSelectValue()}
              options={sortOptions}
              onChange={(e) => handleSortChange(String(e.target.value ?? ''))}
              sx={{ minWidth: { xs: 110, sm: 125 } }}
            />
          </Stack>

          <AppSegmentedControl<'grid' | 'table'>
            value={viewMode}
            onChange={onViewModeChange}
            label={t('viewMode')}
            options={[
              { value: 'grid', label: <GridViewRoundedIcon sx={{ fontSize: 18 }} />, ariaLabel: t('gridView') },
              { value: 'table', label: <TableRowsRoundedIcon sx={{ fontSize: 18 }} />, ariaLabel: t('tableView') },
            ]}
            sx={{ display: { xs: 'none', sm: 'grid' }, width: 104, flexShrink: 0 }}
          />
        </Stack>
      </Box>
    </Box>
  );
};

export default TripFilterBar;
