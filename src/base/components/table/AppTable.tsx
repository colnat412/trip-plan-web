'use client';

import { selectedSurface } from '@/base/theme/surfaces';

import React, { useMemo, useState } from 'react';
import {
  Box,
  Chip,
  Collapse,
  IconButton,
  Tooltip,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import AppTableControlsDialog from './AppTableControlsDialog';
import FilterAltRoundedIcon from '@mui/icons-material/FilterAltRounded';
import FilterAltOffRoundedIcon from '@mui/icons-material/FilterAltOffRounded';
import { useTranslations } from 'next-intl';

import { AppButton, AppLoadingState, AppLoadingIndicator } from '../ui';
import AppEmptyState from '../ui/AppEmptyState';
import AppColumnHeader from './AppColumnHeader';
import AppTablePagination from './AppTablePagination';
import type { AppTableProps, ColumnFilterValue, TableSortState } from './types';

const AppTable = <T,>({
  columns,
  surface = 'card',
  data,
  keyExtractor,
  renderMobileRow,
  isLoading = false,
  isFetching = false,
  loadingScope = 'local',
  pagination,
  emptyState,
  emptyContent,
  header,
  selectedRowId,
  isRowSelected,
  onRowClick,
  sort: controlledSort,
  onSortChange: controlledOnSortChange,
  filters: controlledFilters,
  onFilterChange: controlledOnFilterChange,
  minWidth = 650,
  tableMaxHeight,
  stickyHeader,
  sx,
}: AppTableProps<T>) => {
  const t = useTranslations('table');
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false);

  const [internalSort, setInternalSort] = useState<TableSortState | null>(null);
  const activeSort =
    controlledSort !== undefined ? controlledSort : internalSort;

  const [internalFilters, setInternalFilters] = useState<
    Record<string, ColumnFilterValue>
  >({});
  const activeFilters =
    controlledFilters !== undefined ? controlledFilters : internalFilters;

  const handleSortToggle = (columnId: string) => {
    let newSort: TableSortState | null = null;
    if (!activeSort || activeSort.columnId !== columnId) {
      newSort = { columnId, direction: 'asc' };
    } else if (activeSort.direction === 'asc') {
      newSort = { columnId, direction: 'desc' };
    } else {
      newSort = null;
    }

    if (controlledOnSortChange) {
      controlledOnSortChange(newSort);
    } else {
      setInternalSort(newSort);
    }
  };

  const handleFilterChange = (columnId: string, value: ColumnFilterValue) => {
    const nextFilters = { ...activeFilters };
    if (
      value === null ||
      value === undefined ||
      (Array.isArray(value) && value.length === 0) ||
      String(value).trim() === ''
    ) {
      delete nextFilters[columnId];
    } else {
      nextFilters[columnId] = value;
    }

    if (controlledOnFilterChange) {
      controlledOnFilterChange(nextFilters);
    } else {
      setInternalFilters(nextFilters);
    }
  };

  const handleClearAllFilters = () => {
    if (controlledOnFilterChange) {
      controlledOnFilterChange({});
    } else {
      setInternalFilters({});
    }
  };

  const activeFilterEntries = useMemo(() => {
    return Object.entries(activeFilters).filter(([, val]) => {
      if (val === null || val === undefined) return false;
      if (Array.isArray(val)) return val.length > 0;
      return String(val).trim() !== '';
    });
  }, [activeFilters]);

  const displayData = data;
  const shouldShowLoading =
    (isLoading || isFetching) && displayData.length === 0;

  const defaultKeyExtractor = (item: T, index: number): string | number => {
    if (keyExtractor) return keyExtractor(item, index);
    if (
      typeof item === 'object' &&
      item !== null &&
      'id' in item &&
      (typeof (item as { id: unknown }).id === 'string' ||
        typeof (item as { id: unknown }).id === 'number')
    ) {
      return (item as { id: string | number }).id;
    }
    return index;
  };

  return (
    <Stack
      spacing={0}
      sx={{
        bgcolor: surface === 'plain' ? 'transparent' : 'background.paper',
        borderRadius: surface === 'plain' ? 0 : 'var(--app-radius-card)',
        border: surface === 'plain' ? 0 : 1,
        borderColor: 'divider',
        overflow: 'hidden',
        ...sx,
      }}
    >
      {(header || renderMobileRow) && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            minWidth: 0,
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          {header && <Box sx={{ flex: 1, minWidth: 0 }}>{header}</Box>}
          {renderMobileRow &&
            columns.some((column) => column.sortable || column.filterable) && (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  p: 1,
                  ...(!header && { flex: 1 }),
                }}
              >
                <Tooltip title={t('mobileControls')}>
                  <IconButton
                    aria-label={t('mobileControls')}
                    aria-haspopup="dialog"
                    aria-expanded={mobileControlsOpen}
                    onClick={() => setMobileControlsOpen(true)}
                    sx={{
                      width: 44,
                      height: 44,
                      color:
                        activeFilterEntries.length || activeSort
                          ? 'primary.main'
                          : 'text.secondary',
                      bgcolor:
                        activeFilterEntries.length || activeSort
                          ? 'action.selected'
                          : undefined,
                    }}
                  >
                    <FilterAltRoundedIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            )}
        </Box>
      )}
      {mobileControlsOpen && (
        <AppTableControlsDialog
          columns={columns}
          filters={activeFilters}
          sort={activeSort}
          onClose={() => setMobileControlsOpen(false)}
          onApply={(nextFilters, nextSort) => {
            if (controlledOnFilterChange) controlledOnFilterChange(nextFilters);
            else setInternalFilters(nextFilters);
            if (controlledOnSortChange) controlledOnSortChange(nextSort);
            else setInternalSort(nextSort);
            setMobileControlsOpen(false);
          }}
        />
      )}

      <Collapse in={activeFilterEntries.length > 0} unmountOnExit>
        <Stack
          direction="row"
          sx={{
            py: 1,
            px: { xs: 2, sm: 2.5 },
            bgcolor: 'action.hover',
            borderBottom: 1,
            borderColor: 'divider',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 1,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 0.75,
              flexGrow: 1,
              minWidth: 0,
            }}
          >
            <Typography
              sx={{
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'text.secondary',
                letterSpacing: '0.5px',
              }}
            >
              {t('filtering')}
            </Typography>

            {activeFilterEntries.map(([colId, val]) => {
              const col = columns.find((c) => c.id === colId);
              const label = col ? col.label : colId;
              let displayVal = String(val);
              if (Array.isArray(val)) {
                if (col?.filterOptions) {
                  const labels = val.map((v) => {
                    const opt = col.filterOptions?.find((o) => o.value === v);
                    return opt ? opt.label : String(v);
                  });
                  displayVal = labels.join(', ');
                } else {
                  displayVal = val.join(', ');
                }
              }

              return (
                <Chip
                  key={colId}
                  size="small"
                  label={`${label}: ${displayVal}`}
                  onDelete={() => handleFilterChange(colId, null)}
                  sx={{
                    bgcolor: surface === 'plain' ? 'transparent' : 'background.paper',
                    border: 1,
                    borderColor: 'divider',
                    fontWeight: 600,
                    fontSize: '11px',
                    color: 'primary.main',
                  }}
                />
              );
            })}
          </Box>

          <AppButton
            size="small"
            intent="secondary"
            startIcon={<FilterAltOffRoundedIcon sx={{ fontSize: 13 }} />}
            onClick={handleClearAllFilters}
            sx={{
              fontSize: '11px',
              py: 0.2,
              px: 1,
              minHeight: 24,
            }}
          >
            {t('clearAll')}
          </AppButton>
        </Stack>
      </Collapse>

      {isFetching && !shouldShowLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 0.5 }}>
          <AppLoadingIndicator />
        </Box>
      )}

      {renderMobileRow && (
        <Stack sx={{ display: { xs: 'flex', sm: 'none' }, minWidth: 0 }}>
          {shouldShowLoading ? (
            <AppLoadingState local={loadingScope === 'local'} />
          ) : displayData.length === 0 ? (
            <AppEmptyState
              title={
                activeFilterEntries.length > 0
                  ? t('noResultsFound')
                  : emptyState?.title || t('noData')
              }
              icon={emptyState?.icon}
              action={
                activeFilterEntries.length > 0 ? (
                  <AppButton intent="secondary" onClick={handleClearAllFilters}>
                    {t('clearFilter')}
                  </AppButton>
                ) : emptyState?.onAction && emptyState.actionLabel ? (
                  <AppButton intent="primary" onClick={emptyState.onAction}>
                    {emptyState.actionLabel}
                  </AppButton>
                ) : undefined
              }
            />
          ) : (
            <Box sx={{ opacity: isFetching ? 0.6 : 1 }}>
              {displayData.map((row, index) => (
                <React.Fragment key={defaultKeyExtractor(row, index)}>
                  {renderMobileRow(row, index, displayData)}
                </React.Fragment>
              ))}
            </Box>
          )}
        </Stack>
      )}

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          display: renderMobileRow ? { xs: 'none', sm: 'block' } : undefined,
          borderRadius: 0,
          overflow: tableMaxHeight ? 'auto' : 'hidden',
          maxHeight: tableMaxHeight,
          bgcolor: surface === 'plain' ? 'transparent' : 'background.paper',
        }}
      >
        <Table
          sx={{ minWidth }}
          stickyHeader={stickyHeader ?? Boolean(tableMaxHeight)}
        >
          <TableHead
            sx={{
              bgcolor: surface === 'plain' && !(stickyHeader ?? Boolean(tableMaxHeight)) ? 'transparent' : 'background.paper',
              '& th': {
                bgcolor: surface === 'plain' && !(stickyHeader ?? Boolean(tableMaxHeight)) ? 'transparent' : 'background.paper',
                borderBottom: 1,
                borderColor: 'divider',
              },
            }}
          >
            <TableRow>
              {columns.map((column) => (
                <AppColumnHeader
                  key={column.id}
                  column={column}
                  sort={activeSort}
                  onSortToggle={handleSortToggle}
                  filterValue={activeFilters[column.id]}
                  onFilterChange={handleFilterChange}
                />
              ))}
            </TableRow>
          </TableHead>

          <TableBody
            sx={{
              opacity: isFetching && !shouldShowLoading ? 0.6 : 1,
              transition: 'opacity 0.2s ease',
            }}
          >
            {shouldShowLoading ? (
              <TableRow>
                <TableCell colSpan={columns.length}>
                  <AppLoadingState local={loadingScope === 'local'} />
                </TableCell>
              </TableRow>
            ) : displayData.length === 0 ? (
              activeFilterEntries.length === 0 && emptyContent ? (
                emptyContent
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    sx={{
                      py: 8,
                      textAlign: 'center',
                    }}
                  >
                    <AppEmptyState
                      icon={emptyState?.icon}
                      title={
                        emptyState?.title ||
                        (activeFilterEntries.length > 0
                          ? t('noResultsFound')
                          : t('noData'))
                      }
                      description={emptyState?.description}
                      sx={{ py: 0 }}
                      action={
                        emptyState?.actionLabel && emptyState?.onAction ? (
                          <AppButton
                            intent="primary"
                            size="small"
                            onClick={emptyState.onAction}
                          >
                            {emptyState.actionLabel}
                          </AppButton>
                        ) : activeFilterEntries.length > 0 &&
                          !emptyState?.actionLabel ? (
                          <AppButton
                            intent="secondary"
                            size="small"
                            startIcon={
                              <FilterAltOffRoundedIcon sx={{ fontSize: 14 }} />
                            }
                            onClick={handleClearAllFilters}
                          >
                            {t('clearFilter')}
                          </AppButton>
                        ) : undefined
                      }
                    />
                  </TableCell>
                </TableRow>
              )
            ) : (
              displayData.map((row, index) => {
                const rowKey = defaultKeyExtractor(row, index);
                const itemRecord =
                  typeof row === 'object' && row !== null
                    ? (row as Record<string, unknown>)
                    : null;
                const isSelected = isRowSelected
                  ? isRowSelected(row)
                  : selectedRowId !== undefined &&
                      selectedRowId !== null &&
                      itemRecord &&
                      'id' in itemRecord
                    ? String(itemRecord.id) === String(selectedRowId)
                    : false;

                return (
                  <TableRow
                    key={rowKey}
                    hover={!isSelected}
                    aria-selected={Boolean(isSelected)}
                    onClick={
                      onRowClick
                        ? (e) => {
                            const target = e.target as HTMLElement;
                            if (
                              target.closest(
                                'button, a, input, select, textarea, [role="button"], [role="menuitem"], .MuiIconButton-root, .MuiMenu-root',
                              )
                            ) {
                              return;
                            }
                            onRowClick(row);
                          }
                        : undefined
                    }
                    sx={(theme) => ({
                      cursor: onRowClick ? 'pointer' : 'default',
                      bgcolor: 'inherit',
                      '&:hover': { bgcolor: 'action.hover' },
                      transition: 'background-color 0.15s ease',
                      ...(isSelected && {
                        ...selectedSurface(theme),
                        '& .MuiTableCell-root, & .MuiTypography-root': { color: 'inherit' },
                      }),
                    })}
                  >
                    {columns.map((col) => (
                      <TableCell
                        key={col.id}
                        align={col.align || 'left'}
                        sx={{
                          py: 1.75,
                          fontSize: '13px',
                          color: 'text.primary',
                        }}
                      >
                        {col.renderCell(row, index)}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {pagination && (
        <AppTablePagination
          surface={surface}
          page={pagination.page}
          pageSize={pagination.pageSize}
          totalCount={pagination.totalCount}
          onPageChange={pagination.onPageChange}
          onPageSizeChange={pagination.onPageSizeChange}
          pageSizeOptions={pagination.pageSizeOptions}
        />
      )}
    </Stack>
  );
};

export default AppTable;
