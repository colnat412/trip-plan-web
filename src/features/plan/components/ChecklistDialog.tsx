'use client';

import React, { useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import ChecklistRoundedIcon from '@mui/icons-material/ChecklistRounded';
import { useTranslations } from 'next-intl';

import {
  AppDialog,
  AppEmptyState,
  AppLinearProgress,
} from '@/base/components/ui';
import type { CreateChecklistPayload, PlanChecklist } from '../types';
import type { Trip } from '@/features/trip/types';
import PackingSuggestionCard from '@/features/preparation/components/PackingSuggestionCard';
import AddChecklistForm from './AddChecklistForm';
import ChecklistRow from './ChecklistRow';

export interface ChecklistDialogProps {
  open: boolean;
  onClose: () => void;
  checklists: PlanChecklist[];
  onAdd: (payload: CreateChecklistPayload) => void | Promise<unknown>;
  onSuggestionsSaved: () => void | Promise<unknown>;
  trip?: Trip;
  onToggle: (item: PlanChecklist) => void;
  onDelete: (item: PlanChecklist) => void;
  isLoading?: boolean;
  readOnly?: boolean;
}

const ChecklistDialog = ({
  open,
  onClose,
  checklists,
  onAdd,
  onSuggestionsSaved,
  onToggle,
  onDelete,
  isLoading = false,
  readOnly = false,
  trip,
}: ChecklistDialogProps) => {
  const t = useTranslations('plan');
  const preparation = useTranslations('preparation');
  const [addingSuggestions, setAddingSuggestions] = useState(false);
  const busy = isLoading || addingSuggestions;

  const total = checklists.length;
  const completed = checklists.filter((c) => c.isCompleted).length;
  const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <AppDialog
      open={open}
      onClose={onClose}
      closeDisabled={addingSuggestions}
      title={t('checklist.title')}
      icon={<ChecklistRoundedIcon />}
      maxWidth="sm"
      surface="liquid"
    >
      <Stack spacing={1.5} data-liquid-list="checklist">
        {total > 0 && (
          <Stack spacing={1}>
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 1,
              }}
            >
              <Typography sx={{ fontSize: '13px', color: 'text.secondary' }}>
                {t('checklist.completedCount', { completed, total })}
              </Typography>
              <Typography
                sx={{
                  fontSize: '14px',
                  fontWeight: 700,
                  color: completed === total ? 'success.main' : 'primary.main',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {progressPercent}%
              </Typography>
            </Box>
            <AppLinearProgress
              value={progressPercent}
              height={6}
              aria-label={t('checklist.completedCount', { completed, total })}
              barColor={completed === total ? 'success.main' : 'primary.main'}
            />
          </Stack>
        )}

        {total > completed && <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>{preparation('remaining', { count: total - completed })}</Typography>}

        {!readOnly && (
          <AddChecklistForm onSubmit={onAdd} isLoading={busy} />
        )}

        {total === 0 ? (
          <AppEmptyState
            title={t('checklist.emptyChecklist')}
            icon={<ChecklistRoundedIcon />}
            compact
            sx={{
              p: 2,
              border: '1px dashed',
              borderColor: 'divider',
              borderRadius: 'var(--app-radius-control)',
            }}
          />
        ) : (
          <Stack spacing={1}>
            {checklists.map((item) => (
              <ChecklistRow
                key={item.id}
                item={item}
                onToggle={onToggle}
                onDelete={onDelete}
                disabled={busy}
                readOnly={readOnly}
              />
            ))}
          </Stack>
        )}
        {trip && !readOnly && <PackingSuggestionCard trip={trip} checklists={checklists}
          onSaved={onSuggestionsSaved} onBusyChange={setAddingSuggestions} disabled={isLoading} />}
      </Stack>
    </AppDialog>
  );
};

export default ChecklistDialog;
