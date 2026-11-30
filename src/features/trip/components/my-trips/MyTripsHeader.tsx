'use client';

import React from 'react';
import FlightTakeoffRoundedIcon from '@mui/icons-material/FlightTakeoffRounded';
import { useTranslations } from 'next-intl';

import { AppPageHeader } from '@/base/components/ui';

const MyTripsHeader = () => {
  const t = useTranslations('myTrips');

  return (
    <AppPageHeader
      icon={<FlightTakeoffRoundedIcon />}
      title={t('title')}
    />
  );
};

export default MyTripsHeader;
