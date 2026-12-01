'use client';

import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import { CATEGORY_CONFIG, type ActivityCategory } from '@/base/constants';
import { categoryColors } from '@/base/theme/category-colors';

export interface AppCategoryIconProps {
  category: ActivityCategory | string;
  size?: number;
  bare?: boolean;
}

const AppCategoryIcon = ({ category, size = 40, bare = false }: AppCategoryIconProps) => {
  const t = useTranslations('expense.categories');
  const config = CATEGORY_CONFIG[category] ?? CATEGORY_CONFIG.OTHER;
  const label = t(
    CATEGORY_CONFIG[category] ? (category as ActivityCategory) : 'OTHER',
  );

  return (
    <Box
      component="span"
      role="img"
      aria-label={label}
      title={label}
      sx={(theme) => ({
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        flexShrink: 0,
        bgcolor: 'transparent',
        ...categoryColors(theme, config.color),
        '& .MuiSvgIcon-root': { fontSize: Math.round(size * (bare ? 0.85 : 0.55)) },
      })}
    >
      {config.icon}
    </Box>
  );
};

export default AppCategoryIcon;
