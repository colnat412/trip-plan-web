'use client';

import type { MapsSource, MapCoordinates } from '@/base/types/maps';

import { AppMapSearchPaper, AppMapSearchSourcesContext, AppLoadingIndicator, AppTextField } from '@/base/components/ui';

import React, { useState, useMemo } from 'react';
import {
  Autocomplete,
  Box,
  InputAdornment,
  Typography,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import AppEditIcon from '@/base/components/ui/AppEditIcon';
import { useTranslations } from 'next-intl';

import usePlacesSearch from '../hooks/usePlacesSearch';

export interface PlacePrediction {
  placeId: string;
  coordinates?: MapCoordinates;
  mainText: string;
  secondaryText: string;
  description: string;
  source: MapsSource | 'custom';
}

export interface LocationAutocompleteInputProps {
  value: string;
  destination?: string;
  onChange: (value: string, point?: MapCoordinates) => void;
  onPlaceSelect?: (place: PlacePrediction) => void;
  label?: string;
  placeholder?: string;
  error?: boolean;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

const LocationAutocompleteInput = ({
  value,
  destination = '',
  onChange,
  onPlaceSelect,
  label,
  placeholder,
  error,
  helperText,
  required,
  disabled = false,
  fullWidth = true,
}: LocationAutocompleteInputProps) => {
  const theme = useTheme();
  const t = useTranslations('plan.dialog');
  const tMaps = useTranslations('maps');

  const [prevValue, setPrevValue] = useState<string>(value || '');
  const [inputValue, setInputValue] = useState<string>(value || '');
  const [searchQuery, setSearchQuery] = useState('');
  const { options: displayOptions, loading: isLoading, error: searchError } =
    usePlacesSearch(searchQuery, destination);

  if ((value || '') !== prevValue) {
    setPrevValue(value || '');
    setInputValue(value || '');
    if ((value || '') !== inputValue) setSearchQuery('');
  }

  const selectedValue = useMemo(() => {
    return value || '';
  }, [value]);

  return (
    <AppMapSearchSourcesContext.Provider value={displayOptions.map(option => option.source)}>
    <Autocomplete<PlacePrediction | string, false, false, true>
      slots={{ paper: AppMapSearchPaper }}
      disabled={disabled}
      freeSolo
      value={selectedValue}
      inputValue={inputValue}
      options={displayOptions}
      getOptionLabel={(option) => {
        if (typeof option === 'string') return option;
        return option.description || option.mainText || '';
      }}
      filterOptions={(optionsList, params) => {
        const filtered = [...optionsList] as PlacePrediction[];
        const rawInput = params.inputValue.trim();

        if (!onPlaceSelect && rawInput !== '') {
          const isExactMatch = optionsList.some(
            (opt) =>
              typeof opt !== 'string' &&
              opt.description.toLowerCase() === rawInput.toLowerCase(),
          );

          if (!isExactMatch) {
            filtered.unshift({
              placeId: 'custom-user-input',
              mainText: rawInput,
              secondaryText: t('useRawText'),
              description: rawInput,
              source: 'custom',
            });
          }
        }
        return filtered;
      }}
      onInputChange={(_event, newInputValue, reason) => {
        setInputValue(newInputValue);
        if (reason === 'input' || reason === 'clear') {
          setSearchQuery(newInputValue);
          onChange(newInputValue);
        }
      }}
      onChange={(_event, newValue) => {
        setSearchQuery('');
        if (!newValue) {
          onChange('');
          setInputValue('');
        } else if (typeof newValue === 'string') {
          onChange(newValue);
          setInputValue(newValue);
        } else {
          const chosenText = newValue.description || newValue.mainText || '';
          onChange(chosenText, newValue.coordinates);
          onPlaceSelect?.(newValue);
          setInputValue(chosenText);
        }
      }}
      renderOption={(props, option) => {
        const { key, ...otherProps } = props;
        const isCustom =
          typeof option !== 'string' && option.source === 'custom';
        const mainText = typeof option === 'string' ? option : option.mainText;
        const secondaryText =
          typeof option === 'string' ? '' : option.secondaryText;

        return (
          <Box
            component="li"
            key={key}
            {...otherProps}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              py: 1,
              px: 1.5,
              cursor: 'pointer',
              '&:hover': {
                bgcolor: 'action.hover',
              },
            }}
          >
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: 'var(--app-radius-small)',
                bgcolor: isCustom
                  ? 'action.hover'
                  : alpha(theme.palette.primary.main, 0.12),
                color: isCustom ? 'text.secondary' : 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {isCustom ? (
                <AppEditIcon sx={{ fontSize: '18px' }} />
              ) : (
                <PlaceRoundedIcon sx={{ fontSize: '18px' }} />
              )}
            </Box>

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: '13px',
                  fontWeight: 600,
                  color: 'text.primary',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {mainText}
              </Typography>
              {secondaryText && (
                <Typography
                  sx={{
                    fontSize: '11px',
                    color: isCustom ? 'primary.main' : 'text.secondary',
                    fontWeight: isCustom ? 500 : 400,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {secondaryText}
                </Typography>
              )}
            </Box>

          </Box>
        );
      }}
      renderInput={(params) => (
        <AppTextField
          id={params.id}
          disabled={params.disabled}
          fullWidth={fullWidth ?? params.fullWidth}
          size={params.size}
          label={label}
          placeholder={placeholder}
          required={required}
          error={error || Boolean(searchError)}
          helperText={helperText || (searchError ? tMaps('searchUnavailable') : undefined)}
          slotProps={{
            inputLabel: params.slotProps.inputLabel,
            htmlInput: params.slotProps.htmlInput,
            input: {
              ...params.slotProps.input,
              startAdornment: (
                <>
                  <InputAdornment position="start">
                    <PlaceRoundedIcon
                      sx={{
                        fontSize: '18px',
                        color: 'text.secondary',
                        ml: 0.5,
                      }}
                    />
                  </InputAdornment>
                  {params.slotProps.input.startAdornment}
                </>
              ),
              endAdornment: (
                <>
                  {isLoading ? (
                    <AppLoadingIndicator
                      sx={{ mr: 1, color: 'text.secondary' }}
                    />
                  ) : null}
                  {params.slotProps.input.endAdornment}
                </>
              ),
            },
          }}
        />
      )}
    />
    </AppMapSearchSourcesContext.Provider>
  );
};

export default LocationAutocompleteInput;
