'use client';

import { Chip, type ChipProps } from '@mui/material';
import { useTranslations } from 'next-intl';
import { type TripCategory, CATEGORY_CONFIG } from '@/base/constants';
import { categoryColors } from '@/base/theme/category-colors';

export type CategoryType = TripCategory | string;
export { CATEGORY_CONFIG };



type KnownCategory =
  | 'ACCOMMODATION'
  | 'TRANSPORTATION'
  | 'FOOD_BEVERAGE'
  | 'VISIT'
  | 'SIGHTSEEING'
  | 'SHOPPING'
  | 'OTHER';

export interface AppCategoryChipProps extends Omit<ChipProps, 'color'> {
  category: CategoryType;
}

const AppCategoryChip = ({
  category,
  size = 'small',
  sx,
  label: customLabel,
  ...chipProps
}: AppCategoryChipProps) => {
  const t = useTranslations('expense.categories');
  const config = CATEGORY_CONFIG[category] || CATEGORY_CONFIG.OTHER;
  const label =
    customLabel ||
    (CATEGORY_CONFIG[category] ? t(category as KnownCategory) : t('OTHER'));

  return (
    <Chip
      {...chipProps}
      size={size}
      icon={config.icon}
      label={label}
      sx={[
        (theme) => ({
          ...categoryColors(theme, config.color, config.bg),
          fontWeight: 600,
          fontSize: '12px',
          borderRadius: 'var(--app-radius-badge)',
          alignSelf: 'flex-start',
          width: 'fit-content',
          maxWidth: '100%',
          height: 'auto',
          minHeight: 24,
          '& .MuiChip-label': { whiteSpace: 'normal', overflowWrap: 'anywhere', py: 0.25 },
          '& .MuiChip-icon': {
            color: 'inherit',
          },
        }),
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    />
  );
};

export default AppCategoryChip;
