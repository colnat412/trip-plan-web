'use client';

import React from 'react';
import HotelRoundedIcon from '@mui/icons-material/HotelRounded';
import DirectionsSubwayRoundedIcon from '@mui/icons-material/DirectionsSubwayRounded';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import AccountBalanceRoundedIcon from '@mui/icons-material/AccountBalanceRounded';
import ConfirmationNumberRoundedIcon from '@mui/icons-material/ConfirmationNumberRounded';
import ShoppingBagRoundedIcon from '@mui/icons-material/ShoppingBagRounded';
import MoreHorizRoundedIcon from '@mui/icons-material/MoreHorizRounded';
import type { AppSelectOption } from '@/base/components/ui';
import type { SvgIconProps } from '@mui/material';
import { categoryColors } from '@/base/theme/category-colors';

export type TripCategory =
  | 'ACCOMMODATION'
  | 'TRANSPORTATION'
  | 'FOOD_BEVERAGE'
  | 'SIGHTSEEING'
  | 'SHOPPING'
  | 'OTHER';

export const TRIP_CATEGORIES: TripCategory[] = [
  'FOOD_BEVERAGE',
  'TRANSPORTATION',
  'SHOPPING',
  'ACCOMMODATION',
  'SIGHTSEEING',
  'OTHER',
];

export type ActivityCategory = TripCategory | 'VISIT';

export const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  'FOOD_BEVERAGE',
  'VISIT',
  'TRANSPORTATION',
  'ACCOMMODATION',
  'SIGHTSEEING',
  'SHOPPING',
  'OTHER',
];

export const normalizeActivityCategory = (
  category?: string | null,
): ActivityCategory =>
  ACTIVITY_CATEGORIES.includes(category as ActivityCategory)
    ? (category as ActivityCategory)
    : 'OTHER';

export const normalizeTripCategory = (
  category?: string | null,
): TripCategory =>
  TRIP_CATEGORIES.includes(category as TripCategory)
    ? (category as TripCategory)
    : 'OTHER';

interface CategoryConfig {
  icon: React.ReactElement<SvgIconProps>;
  bg: string;
  color: string;
}

const createCategoryConfig = (Icon: typeof HotelRoundedIcon, bg: string, color: string): CategoryConfig => ({
  icon: <Icon sx={(theme) => ({ fontSize: 16, '&&': categoryColors(theme, color) })} />,
  bg,
  color,
});

export const CATEGORY_CONFIG: Record<TripCategory | string, CategoryConfig> = {
  ACCOMMODATION: createCategoryConfig(HotelRoundedIcon, '#ede7f6', '#512da8'),
  TRANSPORTATION: createCategoryConfig(DirectionsSubwayRoundedIcon, '#e3f2fd', '#1565c0'),
  FOOD_BEVERAGE: createCategoryConfig(RestaurantRoundedIcon, '#fff3e0', '#e65100'),
  VISIT: createCategoryConfig(AccountBalanceRoundedIcon, '#e8f5e9', '#2e7d32'),
  SIGHTSEEING: createCategoryConfig(ConfirmationNumberRoundedIcon, '#e0f2f1', '#00695c'),
  SHOPPING: createCategoryConfig(ShoppingBagRoundedIcon, '#fce4ec', '#c2185b'),
  OTHER: createCategoryConfig(MoreHorizRoundedIcon, '#f5f5f5', '#616161'),
};

export const getCategorySelectOptions = (
  tCat: (key: ActivityCategory) => string,
  categories: readonly ActivityCategory[] = TRIP_CATEGORIES,
): AppSelectOption[] => {
  return categories.map((cat) => {
    const config = CATEGORY_CONFIG[cat] || CATEGORY_CONFIG.OTHER;
    return {
      value: cat,
      label: tCat(cat),
      icon: React.cloneElement(
        config.icon,
        {
          fontSize: 'small',
          sx: [
            ...(Array.isArray(config.icon.props.sx) ? config.icon.props.sx : config.icon.props.sx ? [config.icon.props.sx] : []),
            { fontSize: 20 },
          ],
        },
      ),
    };
  });
};
