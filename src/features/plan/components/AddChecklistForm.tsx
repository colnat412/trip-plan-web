'use client';

import React, { useMemo, useState } from 'react';
import { Box } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import BadgeRoundedIcon from '@mui/icons-material/BadgeRounded';
import CheckroomRoundedIcon from '@mui/icons-material/CheckroomRounded';
import DevicesRoundedIcon from '@mui/icons-material/DevicesRounded';
import MedicalServicesRoundedIcon from '@mui/icons-material/MedicalServicesRounded';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import CategoryRoundedIcon from '@mui/icons-material/CategoryRounded';
import { useTranslations } from 'next-intl';

import {
  AppButton,
  AppSelect,
  AppTextField,
  type AppSelectOption,
} from '@/base/components/ui';
import type { ChecklistCategory, CreateChecklistPayload } from '../types';

export interface AddChecklistFormProps {
  onSubmit: (payload: CreateChecklistPayload) => void;
  isLoading?: boolean;
}

const AddChecklistForm = ({
  onSubmit,
  isLoading = false,
}: AddChecklistFormProps) => {
  const t = useTranslations('plan');
  const tCat = useTranslations('plan.checklistCategories');

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ChecklistCategory | ''>('');

  const categoryOptions: AppSelectOption[] = useMemo(
    () => [
      { value: 'DOCUMENTS', label: tCat('DOCUMENTS'), icon: <BadgeRoundedIcon fontSize="small" /> },
      { value: 'CLOTHING', label: tCat('CLOTHING'), icon: <CheckroomRoundedIcon fontSize="small" /> },
      { value: 'ELECTRONICS', label: tCat('ELECTRONICS'), icon: <DevicesRoundedIcon fontSize="small" /> },
      { value: 'MEDICAL', label: tCat('MEDICAL'), icon: <MedicalServicesRoundedIcon fontSize="small" /> },
      { value: 'TASKS', label: tCat('TASKS'), icon: <TaskAltRoundedIcon fontSize="small" /> },
      { value: 'OTHER', label: tCat('OTHER'), icon: <Inventory2RoundedIcon fontSize="small" /> },
    ],
    [tCat],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || !category || !title.trim()) return;

    onSubmit({
      title: title.trim(),
      category,
    });
    setTitle('');
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        width: '100%',
      }}
    >
      <AppSelect
        label={t('checklist.categorySelect')}
        value={category}
        onChange={(e) => setCategory(e.target.value as ChecklistCategory | '')}
        options={[{ value: '', label: t('checklist.chooseCategory'), icon: <CategoryRoundedIcon fontSize="small" /> }, ...categoryOptions]}
        mobilePresentation="dropdown"
        showSelectedCheck
        disabled={isLoading}
        size="small"
        fullWidth
      />

      {category && <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
        <AppTextField
          label={t('checklist.itemLabel')}
          placeholder={t('checklist.inputPlaceholder')}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isLoading}
          size="small"
          fullWidth
        />

        <AppButton
          type="submit"
          intent="primary"
          size="small"
          startIcon={<AddRoundedIcon />}
          disabled={isLoading || !title.trim()}
          loading={isLoading}
          sx={{ flexShrink: 0, minHeight: 44, px: 2 }}
        >
          {t('checklist.addBtn')}
        </AppButton>
      </Box>}
    </Box>
  );
};

export default AddChecklistForm;
