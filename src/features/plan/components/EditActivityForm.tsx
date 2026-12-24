'use client';

import { FORM_SPACING } from '@/base/theme/layout';
import useDialogDraft from '@/base/hooks/use-dialog-draft';

import React, { useMemo, useRef, useState } from 'react';
import { Box, FormControlLabel, Stack, Switch } from '@mui/material';
import { useTranslations } from 'next-intl';

import {
  AppImageUploader,
  AppToast,
  AppTimePicker,
  AppNumberInput,
  AppSelect,
  AppTextArea,
  AppTextField,
  type AppSelectOption,
} from '@/base/components/ui';
import { useUploadFile } from '@/base/hooks';
import {
  ACTIVITY_CATEGORIES,
  getCategorySelectOptions,
  normalizeActivityCategory,
} from '@/base/constants';
import type {
  ActivityCategory,
  ActivityStatus,
  PlanActivity,
  UpdateActivityPayload,
} from '../types';
import { LocationFieldRow } from './ActivityPinPicker';
import type { MapCoordinates } from '@/base/types/maps';
import LocationAutocompleteInput from './LocationAutocompleteInput';

export interface EditActivityFormProps {
  formId: string;
  activity: PlanActivity;
  tripCurrency?: string;
  destination?: string;
  isLoading?: boolean;
  onSubmit: (payload: UpdateActivityPayload) => void | Promise<unknown>;
  onSavingChange?: (saving: boolean) => void;
}

const EditActivityForm = ({
  formId,
  activity,
  tripCurrency = 'VND',
  destination,
  isLoading = false,
  onSubmit,
  onSavingChange,
}: EditActivityFormProps) => {
  const tToast = useTranslations('plan.toasts');
  const tCat = useTranslations('plan.categories');
  const tStatus = useTranslations('plan.statuses');
  const tDialog = useTranslations('plan.dialog');

  const upload = useUploadFile();
  const [imageFile, setImageFile] = useState<File | null | undefined>();
  const [imageUpload, setImageUpload] = useState<{ file: File; id: string }>();
  const [saving, setSaving] = useState(false);
  const [imageError, setImageError] = useState(false);
  const busy = isLoading || saving;
  const inFlight = useRef(false);
  const [title, setTitle] = useState(activity.title || '');
  const [category, setCategory] = useState<ActivityCategory>(
    normalizeActivityCategory(activity.category || 'FOOD_BEVERAGE'),
  );
  const [status, setStatus] = useState<ActivityStatus>(
    activity.status || 'PLANNED',
  );
  const [timeLocked, setTimeLocked] = useState(activity.timeLocked ?? false);
  const [startTime, setStartTime] = useState(
    activity.startTime ? activity.startTime.slice(0, 5) : '',
  );
  const [endTime, setEndTime] = useState(
    activity.endTime ? activity.endTime.slice(0, 5) : '',
  );
  const [pin, setPin] = useState<MapCoordinates | null>(activity.pin ?? null);
  const [location, setLocation] = useState(activity.location || '');
  const [estimatedCost, setEstimatedCost] = useState<number | undefined>(
    activity.estimatedCost > 0 ? activity.estimatedCost : undefined,
  );
  const [note, setNote] = useState(activity.note || '');
  const [titleError, setTitleError] = useState('');
  const [timeError, setTimeError] = useState('');

  useDialogDraft(() => ({
    title, category, status, startTime, endTime, timeLocked, pin, location, estimatedCost, note,
    image: imageFile === undefined ? undefined : imageFile === null ? null : [imageFile.name, imageFile.size, imageFile.lastModified],
  }));

  const categoryOptions: AppSelectOption[] = useMemo(
    () => getCategorySelectOptions(tCat, ACTIVITY_CATEGORIES),
    [tCat],
  );

  const statusOptions: AppSelectOption[] = useMemo(
    () => [
      { value: 'PLANNED', label: tStatus('PLANNED') },
      { value: 'IN_PROGRESS', label: tStatus('IN_PROGRESS') },
      { value: 'COMPLETED', label: tStatus('COMPLETED') },
      { value: 'SKIPPED', label: tStatus('SKIPPED') },
    ],
    [tStatus],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy || inFlight.current) return;
    if (!title.trim()) {
      setTitleError(tDialog('titleRequired'));
      return;
    }
    setTitleError('');

    if (timeLocked && (!startTime || !endTime || endTime <= startTime)) {
      setTimeError(tDialog('lockRequired'));
      return;
    }
    if (startTime && endTime && endTime < startTime) {
      setTimeError(tDialog('timeOrderInvalid'));
      return;
    }
    setTimeError('');

    inFlight.current = true;
    setSaving(true);
    onSavingChange?.(true);
    setImageError(false);
    try {
      let imageUploadId = imageFile && imageUpload?.file === imageFile ? imageUpload.id : undefined;
      if (imageFile && !imageUploadId) {
        const response = await upload.mutateAsync({ file: imageFile, purpose: 'ACTIVITY_IMAGE' });
        imageUploadId = response.data.uploadId;
        setImageUpload({ file: imageFile, id: imageUploadId });
      }
      await onSubmit({
        imageUploadId,
        removeImage: imageFile === null,
        title: title.trim(),
        category,
        status,
        timeLocked,
        pin,
        clearPin: !pin,
        startTime: startTime.trim() || undefined,
        endTime: endTime.trim() || undefined,
        location: location.trim() || undefined,
        estimatedCost: estimatedCost && estimatedCost > 0 ? estimatedCost : 0,
        note: note.trim() || undefined,
      });
    } catch {
      setImageError(true);
    } finally {
      inFlight.current = false;
      setSaving(false);
      onSavingChange?.(false);
    }
  };

  return (
    <Box id={formId} component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
      <Stack spacing={FORM_SPACING}>
        <AppImageUploader
          src={activity.imageUrl}
          file={imageFile}
          alt={activity.title}
          variant="cover"
          disabled={busy}
          onChange={setImageFile}
        />
        <AppToast
          open={imageError}
          message={tToast('error')}
          severity="error"
          onClose={() => setImageError(false)}
        />
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: FORM_SPACING, alignItems: 'start' }}>
          <AppTextField
            disabled={busy}
            label={tDialog('titleLabel')}
            placeholder={tDialog('titlePlaceholder')}
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (titleError) setTitleError('');
            }}
            error={!!titleError}
            helperText={titleError}
            fullWidth
            required
          />
          <AppSelect
            disabled={busy}
            label={tDialog('categoryLabel')}
            mobilePresentation="dropdown"
            value={category}
            onChange={(e) => setCategory(e.target.value as ActivityCategory)}
            options={categoryOptions}
            fullWidth
          />
          <AppSelect
            disabled={busy}
            label={tDialog('statusLabel')}
            mobilePresentation="dropdown"
            value={status}
            onChange={(e) => setStatus(e.target.value as ActivityStatus)}
            options={statusOptions}
            fullWidth
          />
          <Box sx={{
            minWidth: 0,
            '& .MuiOutlinedInput-root': { pr: 1 },
            '& input[aria-haspopup="dialog"]': { px: 1.25, fontSize: 14 },
            '& .MuiInputAdornment-root': { ml: 0 },
            '@media (max-width: 359px)': { '& .MuiInputAdornment-root': { display: 'none' } },
          }}>
            <AppTimePicker
              mode="range"
              label={tDialog('timeRangeLabel')}
              value={[startTime, endTime]}
              disabled={busy}
              error={!!timeError}
              helperText={timeError}
              onChange={([start, end]) => {
                setStartTime(start);
                setEndTime(end);
                if (timeError) setTimeError('');
              }}
            />
          </Box>
        </Box>
        <LocationFieldRow pin={pin} disabled={busy} destination={destination} onChange={(point, label) => {
          setPin(point);
          if (label) setLocation(label);
        }}>
          <LocationAutocompleteInput
            destination={destination}
            disabled={busy}
            label={tDialog('locationLabel')}
            placeholder={tDialog('locationPlaceholder')}
            value={location}
            onChange={(newVal, point) => { setLocation(newVal); setPin(point ?? null); }}
            fullWidth
          />
        </LocationFieldRow>
        <FormControlLabel sx={{ m: 0, justifyContent: 'space-between' }} labelPlacement="start"
          label={tDialog('timeLocked')} control={<Switch checked={timeLocked} disabled={busy}
            onChange={(_, checked) => { setTimeLocked(checked); setTimeError(''); }} />} />
        <AppNumberInput
          emphasis="primary"
          size="small"
          disabled={busy}
          label={tDialog('estimatedCostLabel')}
          value={estimatedCost}
          onValueChange={(val) => setEstimatedCost(val)}
          currencySuffix={tripCurrency}
          fullWidth
          sx={{ gap: 0.5, '& .MuiInputLabel-root': { fontSize: 13, fontWeight: 500 } }}
        />

        <AppTextArea
          disabled={busy}
          label={tDialog('noteLabel')}
          placeholder={tDialog('notePlaceholder')}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          fullWidth
        />

      </Stack>
    </Box>
  );
};

export default EditActivityForm;
