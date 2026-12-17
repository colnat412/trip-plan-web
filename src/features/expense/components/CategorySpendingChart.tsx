'use client';

import { useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import type { Theme } from '@mui/material/styles';
import { keyframes } from '@mui/material/styles';
import DonutLargeRoundedIcon from '@mui/icons-material/DonutLargeRounded';
import { useLocale, useTranslations } from 'next-intl';
import { AppButton, AppEmptyState } from '@/base/components/ui';
import { CATEGORY_CONFIG } from '@/base/components/ui/AppCategoryChip';
import { formatCurrency, formatCompactCurrency } from '@/base/utils';
import type { CategoryBreakdown } from '../types';

interface CategorySpendingChartProps {
  breakdown: CategoryBreakdown[];
  currency: string;
  totalBudget: number;
  compact?: boolean;
}

const drawSegment = keyframes`
  from { stroke-dasharray: 0 var(--chart-circumference); }
  to { stroke-dasharray: var(--chart-dasharray); }
`;

const CategorySpendingChart = ({ breakdown, currency, totalBudget, compact = false }: CategorySpendingChartProps) => {
  const locale = useLocale();
  const t = useTranslations('expense.spendingChart');
  const tCategories = useTranslations('expense.categories');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const categories = breakdown
    .map(item => ({ ...item,
      spentAmount: Number.isFinite(item.spentAmount) ? Math.max(0, item.spentAmount) : 0,
      limitAmount: Number.isFinite(item.limitAmount) ? Math.max(0, item.limitAmount) : 0,
    }))
    .filter(item => item.spentAmount > 0 || item.limitAmount > 0)
    .sort((first, second) => second.spentAmount - first.spentAmount);
  const totalSpent = categories.reduce((sum, item) => sum + item.spentAmount, 0);
  const selectedItem = categories.find(item => item.category === selectedCategory);
  const label = (category: CategoryBreakdown['category']) => tCategories.has(category) ? tCategories(category) : tCategories('OTHER');
  const money = (value: number) => formatCurrency(value, currency, locale);
  const amountTextSx = (overBudget: boolean) => (theme: Theme) => {
    const palette = theme.vars?.palette ?? theme.palette;
    return {
      color: overBudget ? palette.error.main : palette.text.primary,
      ...theme.applyStyles('dark', { color: overBudget ? palette.error.light : palette.text.primary }),
    };
  };
  const centerLabel = selectedItem ? label(selectedItem.category) : t('spent');
  const centerAmount = selectedItem?.spentAmount ?? totalSpent;
  const centerBudget = selectedItem ? selectedItem.limitAmount : Math.max(0, Number.isFinite(totalBudget) ? totalBudget : 0);
  const fullAmount = money(centerAmount);
  const compactMoney = (value: number) => formatCompactCurrency(value, currency, locale).replace(/ VND$/, '');
  const displayAmount = fullAmount;
  const percentage = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 })
    .format(totalSpent > 0 ? centerAmount / totalSpent : 0);
  const toggleCategory = (category: string) => setSelectedCategory(current => current === category ? null : category);
  const summary = t('categorySummary', { category: selectedItem ? centerLabel : t('allCategories'),
    spent: fullAmount, budget: centerBudget > 0 ? money(centerBudget) : t('notSet') });
  const circumference = 2 * Math.PI * 88;
  const spending = categories.filter(item => item.spentAmount > 0);
  const segments = spending.map((item, index) => {
    const length = item.spentAmount / totalSpent * circumference;
    const previousSpent = spending.slice(0, index).reduce((sum, previous) => sum + previous.spentAmount, 0);
    return { ...item, length, offset: previousSpent / totalSpent * circumference,
      gap: spending.length > 1 ? Math.min(3, length * 0.12) : 0 };
  });
  const chartDataKey = categories.map(item => `${item.category}:${item.spentAmount}:${item.limitAmount}`).join('|');

  return (
    <Box component="section" data-expense-chart sx={{ minWidth: 0, width: '100%',
      '& svg, & [role="button"], & button': { WebkitTapHighlightColor: 'transparent' } }}>
      <Stack spacing={1.5}>
        <Typography component="h2" sx={{ fontSize: '14px', fontWeight: 600 }}>{t('title')}</Typography>
        {categories.length === 0 ? <AppEmptyState title={t('empty')} icon={<DonutLargeRoundedIcon />} /> : (
          <Stack spacing={0.75} sx={{ alignItems: 'center', minWidth: 0, width: '100%' }}>
            <Box key={chartDataKey} sx={{ width: compact ? 208 : 240, maxWidth: '100%', color: 'text.primary',
              userSelect: 'none', WebkitUserSelect: 'none' }}>
              <svg viewBox="0 0 240 240" width="100%" role="group" aria-label={summary}
                style={{ display: 'block', fontFamily: 'inherit' }}>
                <title>{summary}</title>
                <circle cx="120" cy="120" r="88" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="30" />
                {segments.map(segment => (
                  <Box component="circle" key={segment.category} cx="120" cy="120" r="88" fill="none"
                    stroke={(CATEGORY_CONFIG[segment.category] || CATEGORY_CONFIG.OTHER).color}
                    strokeWidth={selectedItem?.category === segment.category ? 40 : 30}
                    strokeDasharray={`${segment.length - segment.gap} ${circumference - segment.length + segment.gap}`}
                    strokeDashoffset={-segment.offset} transform="rotate(-90 120 120)"
                    opacity={!selectedItem || selectedItem.category === segment.category ? 1 : 0.3}
                    role="button" tabIndex={0} aria-pressed={selectedItem?.category === segment.category}
                    aria-label={`${label(segment.category)}: ${money(segment.spentAmount)}`}
                    onClick={() => toggleCategory(segment.category)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        toggleCategory(segment.category);
                      }
                    }}
                    sx={{ cursor: 'pointer', outline: 'none',
                      '--chart-circumference': circumference,
                      '--chart-dasharray': `${segment.length - segment.gap} ${circumference - segment.length + segment.gap}`,
                      animation: `${drawSegment} 600ms cubic-bezier(0.2, 0, 0, 1) both`,
                      '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                      '&:focus-visible': { stroke: 'text.primary', opacity: 1 } }} />
                ))}
                <text x="120" y="100" textAnchor="middle" fill="currentColor" fontSize="12" opacity="0.7"
                  textLength={centerLabel.length > 18 ? 120 : undefined} lengthAdjust="spacingAndGlyphs">{centerLabel}</text>
                <Box component="text" x="120" y="126" textAnchor="middle" fill="currentColor" fontSize="20" fontWeight="700"
                  textLength={displayAmount.length > 12 ? 124 : undefined} lengthAdjust="spacingAndGlyphs"
                  sx={amountTextSx(centerBudget > 0 && centerAmount > centerBudget)}>{displayAmount}</Box>
                <text x="120" y="146" textAnchor="middle" fill="currentColor" fontSize="11" opacity="0.7">
                  {t('percentageOfTotal', { percentage })}
                </text>
              </svg>
            </Box>
            <Box component="ul" sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 0.75,
              p: 0, m: 0, listStyle: 'none', width: '100%', minWidth: 0 }}>
              {categories.map(item => {
                const selected = selectedItem?.category === item.category;
                const categoryConfig = CATEGORY_CONFIG[item.category] || CATEGORY_CONFIG.OTHER;
                const overAmount = item.limitAmount > 0 ? Math.max(0, item.spentAmount - item.limitAmount) : 0;
                const details = t('categorySummary', { category: label(item.category), spent: money(item.spentAmount),
                  budget: item.limitAmount > 0 ? money(item.limitAmount) : t('notSet') });
                const accessibleLabel = `${details}${overAmount > 0 ? `. ${t('overBudget', { amount: money(overAmount) })}` : ''}`;
                return (
                  <Box component="li" key={item.category} sx={{ display: 'flex', minWidth: 0 }}>
                    <AppButton data-liquid-skip intent="text" selected={selected} fullWidth disableRipple aria-pressed={selected} aria-label={accessibleLabel} title={accessibleLabel}
                      onClick={() => toggleCategory(item.category)}
                      sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', alignItems: 'center',
                        gap: 0.5, minHeight: 44, minWidth: 0, px: 1, py: 0.5,
                        borderWidth: 1, borderStyle: 'solid', borderRadius: 'var(--app-radius-control)',
                        ...(!selected && { color: 'text.primary', bgcolor: 'background.paper', borderColor: 'divider',
                          '&:hover': { bgcolor: 'action.hover', borderColor: 'divider' } }),
                      }}>
                      <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 0.75, minWidth: 0 }}>
                        <Box component="span" aria-hidden="true" sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                          width: 20, height: 20, flexShrink: 0, color: selected ? 'inherit' : categoryConfig.color,
                          '& .MuiSvgIcon-root': { fontSize: 18 } }}>{categoryConfig.icon}</Box>
                        <Box component="span" sx={{ flex: 1, minWidth: 0, fontSize: '12px', fontWeight: selected ? 700 : 600,
                          color: 'inherit', textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label(item.category)}</Box>
                      </Box>
                      <Box component="span" sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 0.75,
                        minWidth: 0, maxWidth: '100%', fontVariantNumeric: 'tabular-nums' }}>
                        <Box component="span" sx={[{ fontSize: '12px', fontWeight: 700, textAlign: 'right', whiteSpace: 'nowrap' },
                          selected ? { color: 'inherit' } : amountTextSx(overAmount > 0)]}>{compactMoney(item.spentAmount)}</Box>
                      </Box>
                    </AppButton>
                  </Box>
                );
              })}
            </Box>
          </Stack>
        )}
      </Stack>
    </Box>
  );
};

export default CategorySpendingChart;
