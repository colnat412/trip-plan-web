'use client';

import { useId, useState } from 'react';
import { Box, Collapse, Stack, Typography, useMediaQuery } from '@mui/material';
import type { Theme } from '@mui/material/styles';
import { keyframes } from '@mui/material/styles';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import DonutLargeRoundedIcon from '@mui/icons-material/DonutLargeRounded';
import { useLocale, useTranslations } from 'next-intl';
import { AppButton, AppEmptyState } from '@/base/components/ui';
import { CATEGORY_CONFIG } from '@/base/components/ui/AppCategoryChip';
import { formatCurrency, formatCompactCurrency } from '@/base/utils';
import type { CategoryBreakdown } from '../types';
import { expenseSelectedOptionSx } from './expense-form.styles';

interface CategorySpendingChartProps {
  breakdown: CategoryBreakdown[];
  currency: string;
  totalBudget: number;
  compact?: boolean;
  hideDetails?: boolean;
}

const chartWidth = 360;
const outerRadius = 82;
const selectedOuterRadius = outerRadius + 5;
const innerRadius = 48;
const fullTurn = 2 * Math.PI;

const showChart = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const point = (radius: number, angle: number) => [
  chartWidth / 2 + radius * Math.cos(angle),
  radius * Math.sin(angle),
] as const;

const circlePath = (radius: number) =>
  `M ${chartWidth / 2} ${-radius} a ${radius} ${radius} 0 1 1 0 ${2 * radius} a ${radius} ${radius} 0 1 1 0 ${-2 * radius} Z`;

const ringSlice = (from: number, to: number, sliceOuterRadius: number) => {
  const span = to - from;
  const inset = Math.min(0.018, span / 10);
  const start = from + inset;
  const end = to - inset;
  const corner = Math.min(4, (end - start) * innerRadius / 4);
  const largeArc = (radius: number) => Number(end - start - 2 * corner / radius > Math.PI);
  const at = (radius: number, angle: number) => point(radius, angle).join(' ');

  return [
    `M ${at(sliceOuterRadius, start + corner / sliceOuterRadius)}`,
    `A ${sliceOuterRadius} ${sliceOuterRadius} 0 ${largeArc(sliceOuterRadius)} 1 ${at(sliceOuterRadius, end - corner / sliceOuterRadius)}`,
    `Q ${at(sliceOuterRadius, end)} ${at(sliceOuterRadius - corner, end)}`,
    `L ${at(innerRadius + corner, end)}`,
    `Q ${at(innerRadius, end)} ${at(innerRadius, end - corner / innerRadius)}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArc(innerRadius)} 0 ${at(innerRadius, start + corner / innerRadius)}`,
    `Q ${at(innerRadius, start)} ${at(innerRadius + corner, start)}`,
    `L ${at(sliceOuterRadius - corner, start)}`,
    `Q ${at(sliceOuterRadius, start)} ${at(sliceOuterRadius, start + corner / sliceOuterRadius)} Z`,
  ].join(' ');
};

const CategorySpendingChart = ({ breakdown, currency, totalBudget, compact = false, hideDetails = false }: CategorySpendingChartProps) => {
  const locale = useLocale();
  const t = useTranslations('expense.spendingChart');
  const tCategories = useTranslations('expense.categories');
  const detailsId = useId();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const isDesktop = useMediaQuery((theme: Theme) => theme.breakpoints.up('md'));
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
  const compactMoney = (value: number) => formatCompactCurrency(value, currency, locale, false);
  const displayAmount = formatCurrency(centerAmount, currency, locale, false);
  const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 });
  const percentage = percent.format(totalSpent > 0 ? centerAmount / totalSpent : 0);
  const toggleCategory = (category: string) => setSelectedCategory(current => current === category ? null : category);
  const summary = t('categorySummary', { category: selectedItem ? centerLabel : t('allCategories'),
    spent: fullAmount, budget: centerBudget > 0 ? money(centerBudget) : t('notSet') });
  const spending = categories.filter(item => item.spentAmount > 0);
  const segments = spending.map((item, index) => {
    const spentBefore = spending.slice(0, index).reduce((sum, entry) => sum + entry.spentAmount, 0);
    const start = spentBefore / totalSpent * fullTurn - Math.PI / 2;
    const end = (spentBefore + item.spentAmount) / totalSpent * fullTurn - Math.PI / 2;
    const middle = (start + end) / 2;
    return { ...item, start, end, middle, side: Math.cos(middle) < 0 ? -1 : 1,
      color: (CATEGORY_CONFIG[item.category] || CATEGORY_CONFIG.OTHER).color };
  });
  const labelSpacing = 28;
  const sideGroups = [-1, 1].map(side => segments.filter(segment => segment.side === side)
    .sort((first, second) => Math.sin(first.middle) - Math.sin(second.middle)));
  const chartHeight = Math.max(196, Math.max(...sideGroups.map(group => group.length)) * labelSpacing + 24);
  const centerY = chartHeight / 2;
  const callouts = sideGroups.flatMap(group => {
    let previousY = 12 - labelSpacing;
    return group.map((segment, index) => {
      const [anchorX, anchorY] = point((selectedItem?.category === segment.category ? selectedOuterRadius : outerRadius) + 4, segment.middle);
      const [bendX, bendY] = point(outerRadius + 10, segment.middle);
      const labelY = Math.max(previousY + labelSpacing,
        Math.min(centerY + bendY, chartHeight - 22 - (group.length - index - 1) * labelSpacing));
      previousY = labelY;
      return { ...segment, anchorX, anchorY: centerY + anchorY, bendX, bendY: centerY + bendY, labelY };
    });
  });
  const chartDataKey = categories.map(item => `${item.category}:${item.spentAmount}:${item.limitAmount}`).join('|');

  return (
    <Box component="section" data-expense-chart sx={{ minWidth: 0, width: '100%',
      '& svg, & [role="button"], & button': { WebkitTapHighlightColor: 'transparent' } }}>
        {categories.length === 0 ? <AppEmptyState title={t('empty')} icon={<DonutLargeRoundedIcon />} /> : (
          <Stack useFlexGap spacing={{ xs: 0.75, md: 3 }} direction={{ xs: 'column', md: 'row' }}
            sx={{ alignItems: 'center', minWidth: 0, width: '100%' }}>
            <Box sx={{ width: compact ? { xs: 380, md: 440 } : 440, maxWidth: '100%', color: 'text.primary',
              flex: { md: '1 1 0' }, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 1.5,
              userSelect: 'none', WebkitUserSelect: 'none' }}>
              <Typography component="h2" sx={{ fontSize: '14px', fontWeight: 600,
                textAlign: { md: 'center' } }}>{t('title')}</Typography>
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} width="100%" role="group" aria-label={summary}
                style={{ display: 'block', fontFamily: 'inherit' }}>
                <title>{summary}</title>
                <circle cx={chartWidth / 2} cy={centerY} r={outerRadius + 4} fill="var(--mui-palette-action-hover)" />
                <circle cx={chartWidth / 2} cy={centerY} r={innerRadius} fill="var(--mui-palette-background-paper)" />
                <Box component="g" key={chartDataKey}
                  sx={{ animation: `${showChart} 360ms ease-out both`, '@media (prefers-reduced-motion: reduce)': { animation: 'none' } }}>
                  {callouts.map(segment => {
                    const left = segment.side === -1;
                    const textX = left ? 4 : chartWidth - 4;
                    const lineX = left ? 78 : chartWidth - 78;
                    const categoryLabel = label(segment.category);
                    return <g key={segment.category} aria-hidden="true" pointerEvents="none">
                      <path d={`M ${segment.anchorX} ${segment.anchorY} L ${segment.bendX} ${segment.bendY} L ${lineX} ${segment.labelY} H ${left ? 54 : chartWidth - 54}`}
                        fill="none" stroke="var(--mui-palette-text-secondary)" strokeOpacity={0.42} strokeDasharray="2 2" />
                      <rect x={left ? 0 : chartWidth - 50} y={segment.labelY - 8} width={50} height={16} rx={8}
                        fill="var(--mui-palette-action-hover)" />
                      <circle cx={left ? 8 : chartWidth - 42} cy={segment.labelY} r={2.75} fill={segment.color} />
                      <text x={left ? 15 : textX} y={segment.labelY + 3.5} textAnchor={left ? 'start' : 'end'}
                        fill="currentColor" fontSize="10" fontWeight="700">{percent.format(segment.spentAmount / totalSpent)}</text>
                      <text x={textX} y={segment.labelY + 19} textAnchor={left ? 'start' : 'end'}
                        fill="var(--mui-palette-text-secondary)" fontSize="11"
                        textLength={categoryLabel.length > 12 ? 75 : undefined} lengthAdjust="spacingAndGlyphs">{categoryLabel}</text>
                    </g>;
                  })}
                  {segments.map(segment => {
                    const selected = selectedItem?.category === segment.category;
                    const sliceOuterRadius = selected ? selectedOuterRadius : outerRadius;
                    const isFull = segments.length === 1;
                    return <Box component="path" key={segment.category} transform={`translate(0 ${centerY})`}
                      d={isFull ? `${circlePath(sliceOuterRadius)} ${circlePath(innerRadius)}`
                        : ringSlice(segment.start, segment.end, sliceOuterRadius)}
                      fillRule="evenodd" fill={segment.color}
                      opacity={!selectedItem || selected ? 1 : 0.48}
                      role="button" tabIndex={0} aria-pressed={selected}
                      aria-label={`${label(segment.category)}: ${money(segment.spentAmount)}, ${percent.format(segment.spentAmount / totalSpent)}`}
                      onClick={() => toggleCategory(segment.category)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          toggleCategory(segment.category);
                        }
                      }}
                      sx={{ cursor: 'pointer', outline: 'none', fill: `color-mix(in srgb, ${segment.color} 73%, white)`,
                        stroke: 'var(--mui-palette-background-paper)',
                        strokeWidth: 1,
                        transition: 'opacity 180ms ease',
                        '@media (hover: hover) and (pointer: fine)': { '&:hover': { opacity: 1 } },
                        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                        '@media (forced-colors: active)': { fill: 'LinkText', stroke: 'Canvas', '&[aria-pressed="true"]': { fill: 'Highlight' } },
                        '&:focus-visible': { stroke: 'currentColor', strokeWidth: 2.5 } }} />;
                  })}
                </Box>
                <text x={chartWidth / 2} y={centerY - 11} textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.7"
                  textLength={centerLabel.length > 15 ? 76 : undefined} lengthAdjust="spacingAndGlyphs">{centerLabel}</text>
                <Box component="text" x={chartWidth / 2} y={centerY + 7} textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700"
                  textLength={displayAmount.length > 10 ? 80 : undefined} lengthAdjust="spacingAndGlyphs"
                  sx={amountTextSx(centerBudget > 0 && centerAmount > centerBudget)}>{displayAmount}</Box>
                <text x={chartWidth / 2} y={centerY + 22} textAnchor="middle" fill="currentColor" fontSize="9" opacity="0.7">
                  {percentage}
                </text>
              </svg>
            </Box>
            {!hideDetails && <>
            <AppButton data-liquid-skip intent="text" size="small" disableRipple aria-expanded={detailsOpen} aria-controls={detailsId}
              endIcon={<KeyboardArrowDownRoundedIcon sx={{ transform: detailsOpen ? 'rotate(180deg)' : undefined }} />}
              onClick={() => setDetailsOpen(open => !open)} sx={{
                display: { xs: 'inline-flex', md: 'none' },
                minHeight: 44, px: 1.25, alignSelf: 'center', justifyContent: 'center',
                color: 'primary.main', fontWeight: 500,
                background: 'transparent', border: 0, boxShadow: 'none',
                '&:hover, &:active': { backgroundColor: 'transparent', color: 'primary.main' },
              }}>
              {t('categoryDetails', { count: categories.length })}
            </AppButton>
            <Collapse id={detailsId} in={isDesktop || detailsOpen} timeout={0}
              sx={{ width: { xs: '100%', md: 240, lg: 280 }, flexShrink: 0 }}>
              <Typography component="h2" sx={{ display: { xs: 'none', md: 'block' },
                fontSize: 14, fontWeight: 600, pb: 1.5 }}>
                {t('categoryDetails', { count: categories.length })}
              </Typography>
              <Box component="ul" sx={{
                display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'minmax(0, 1fr)' }, gap: 0.75,
                p: 0, m: 0, listStyle: 'none', width: '100%', minWidth: 0,
              }}>
                {categories.map(item => {
                  const selected = selectedItem?.category === item.category;
                  const categoryConfig = CATEGORY_CONFIG[item.category] || CATEGORY_CONFIG.OTHER;
                  const overAmount = item.limitAmount > 0 ? Math.max(0, item.spentAmount - item.limitAmount) : 0;
                  const details = t('categorySummary', { category: label(item.category), spent: money(item.spentAmount),
                    budget: item.limitAmount > 0 ? money(item.limitAmount) : t('notSet') });
                  const accessibleLabel = `${details}${overAmount > 0 ? `. ${t('overBudget', { amount: money(overAmount) })}` : ''}`;
                  return (
                    <Box component="li" key={item.category} sx={{ display: 'flex', minWidth: 0 }}>
                      <AppButton data-liquid-skip intent="text" fullWidth disableRipple aria-pressed={selected} aria-label={accessibleLabel} title={accessibleLabel}
                        onClick={() => toggleCategory(item.category)}
                        sx={theme => ({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', alignItems: 'center',
                          gap: 0.5, minHeight: 44, minWidth: 0, px: 1, py: 0.5,
                          borderWidth: 1, borderStyle: 'solid', borderRadius: 'var(--app-radius-control)',
                          color: 'text.primary',
                          '&.Mui-focusVisible': { outlineOffset: -2 },
                          ...(selected ? { ...expenseSelectedOptionSx(theme),
                            '&:hover, &:active': { ...expenseSelectedOptionSx(theme), color: 'text.primary' },
                          } : { borderColor: 'divider', bgcolor: 'background.paper', '&:hover': { bgcolor: 'action.hover' } }),
                        })}>
                        <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 0.75, minWidth: 0 }}>
                          <Box component="span" aria-hidden="true" sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                            width: 20, height: 20, flexShrink: 0, color: categoryConfig.color,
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
            </Collapse>
            </>}
          </Stack>
        )}
    </Box>
  );
};

export default CategorySpendingChart;
