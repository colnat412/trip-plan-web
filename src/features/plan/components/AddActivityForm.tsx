'use client';

import { FORM_SPACING } from '@/base/theme/layout';
import useDialogDraft from '@/base/hooks/use-dialog-draft';

import React, { useMemo, useRef, useState } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Box, FormControlLabel, Stack, Switch } from '@mui/material';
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
import { ACTIVITY_CATEGORIES, getCategorySelectOptions } from '@/base/constants';
import type { ActivityCategory, CreateActivityPayload } from '../types';
import { LocationFieldRow } from './ActivityPinPicker';
import type { MapCoordinates } from '@/base/types/maps';
import LocationAutocompleteInput from './LocationAutocompleteInput';
import ActivityDiscovery from './ActivityDiscovery';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';

export interface AddActivityFormProps {
  formId: string;
  destination?: string;
  initialValues?: Pick<CreateActivityPayload, 'title' | 'location' | 'category' | 'pin'>;
  discovering: boolean;
  onDiscoveringChange: (discovering: boolean) => void;
  tripCurrency?: string;
  isLoading?: boolean;
  onSubmit: (payload: CreateActivityPayload) => void | Promise<unknown>;
  onSavingChange?: (saving: boolean) => void;
}

const AddActivityForm = ({
  formId,
  destination = '',
  initialValues,
  discovering,
  onDiscoveringChange: setDiscovering,
  tripCurrency = 'VND',
  isLoading = false,
  onSubmit,
  onSavingChange,
}: AddActivityFormProps) => {
  const upload = useUploadFile();
  const j = useTranslations('journey');
  const [detailsExpanded, setDetailsExpanded] = useState(true);
  const [imageFile, setImageFile] = useState<File | null | undefined>();
  const [imageUpload, setImageUpload] = useState<{ file: File; id: string }>();
  const [saving, setSaving] = useState(false);
  const [imageError, setImageError] = useState(false);
  const inFlight = useRef(false);
  const busy = isLoading || saving;
  const tToast = useTranslations('plan.toasts');
  const tCat = useTranslations('plan.categories');
  const tDialog = useTranslations('plan.dialog');

  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [category, setCategory] = useState<ActivityCategory | ''>(initialValues?.category ?? '');
  const discoveryCategory = category || 'FOOD_BEVERAGE';
  const [timeLocked, setTimeLocked] = useState(false);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [pin, setPin] = useState<MapCoordinates | null>(initialValues?.pin ?? null);
  const [location, setLocation] = useState(initialValues?.location ?? '');
  const [estimatedCost, setEstimatedCost] = useState<number | undefined>(
    undefined,
  );
  const [note, setNote] = useState('');
  const [titleError, setTitleError] = useState('');
  const [timeError, setTimeError] = useState('');

  useDialogDraft(() => ({
    title, category, startTime, endTime, timeLocked, pin, location, estimatedCost, note,
    image: imageFile ? [imageFile.name, imageFile.size, imageFile.lastModified] : undefined,
  }));

  const categoryOptions: AppSelectOption[] = useMemo(
    () => getCategorySelectOptions(tCat, ACTIVITY_CATEGORIES),
    [tCat],
  );

  const categoryField = (
    <AppSelect
      disabled={busy}
      label={tDialog('categoryLabel')}
      emptyLabel={tDialog('categoryPlaceholder')}
      value={category}
      onChange={(e) => setCategory(e.target.value as ActivityCategory)}
      options={categoryOptions}
      fullWidth
    />
  );
  const timeField = (
    <Stack spacing={0.5}>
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
      <FormControlLabel sx={{ m: 0, justifyContent: 'space-between' }} labelPlacement="start"
            label={tDialog('timeLocked')} control={<Switch checked={timeLocked} disabled={busy}
              onChange={(_, checked) => { setTimeLocked(checked); setTimeError(''); }} />} />
    </Stack>
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy || inFlight.current || discovering) return;
    if (!title.trim()) {
      setTitleError(tDialog('titleRequired'));
      return;
    }
    setTitleError('');

    if (timeLocked && (!startTime || !endTime || endTime <= startTime)) {
      setDetailsExpanded(true);
      setTimeError(tDialog('lockRequired'));
      return;
    }
    if (startTime && endTime && endTime < startTime) {
      setDetailsExpanded(true);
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
        title: title.trim(),
        category: category || undefined,
        timeLocked,
        pin,
        startTime: startTime.trim() || undefined,
        endTime: endTime.trim() || undefined,
        location: location.trim() || undefined,
        estimatedCost: estimatedCost && estimatedCost > 0 ? estimatedCost : undefined,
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
    <Box id={formId} component="form" onSubmit={handleSubmit} sx={{ width: '100%',
      ...(discovering && { display: 'flex', flexDirection: 'column', flex: '1 1 0', minHeight: 0 }) }}>
      <Stack spacing={FORM_SPACING} sx={discovering ? { flex: '1 1 0', minHeight: 0 } : undefined}>
        {discovering ? <ActivityDiscovery destination={destination} category={discoveryCategory} disabled={busy}
          onCategoryChange={setCategory}
          onChoose={(place) => { setTitle(place.mainText); setPin(place.coordinates ?? null); setLocation(place.description || place.mainText); setCategory(discoveryCategory); setTitleError(''); setDiscovering(false); }} /> : <>
        <AppToast open={imageError} message={tToast('error')} severity="error" onClose={() => setImageError(false)} />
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
          autoFocus
        />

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
        {initialValues && categoryField}
        {initialValues && timeField}

        <Accordion expanded={detailsExpanded} onChange={(_, expanded) => setDetailsExpanded(expanded)} disableGutters elevation={0} sx={{ bgcolor: 'transparent', '&:before': { display: 'none' } }}>
          <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />}>{j('optional')}</AccordionSummary>
          <AccordionDetails sx={{ display: 'flex', flexDirection: 'column', gap: FORM_SPACING }}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
              }}
            >
              {!initialValues && <Box sx={{ flex: 1, minWidth: 0 }}>{categoryField}</Box>}
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <AppNumberInput
                  emphasis="primary"
                  disabled={busy}
                  label={tDialog('estimatedCostLabel')}
                  value={estimatedCost}
                  onValueChange={(val) => setEstimatedCost(val)}
                  currencySuffix={tripCurrency}
                  fullWidth
                />
              </Box>
            </Box>

            {!initialValues && timeField}

            <AppTextArea
              disabled={busy}
              label={tDialog('noteLabel')}
              placeholder={tDialog('notePlaceholder')}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              fullWidth
            />

            <AppImageUploader file={imageFile} alt={title} variant="cover" disabled={busy} onChange={setImageFile} />
          </AccordionDetails>
        </Accordion>
        </>}
      </Stack>
    </Box>
  );
};

export default AddActivityForm;
