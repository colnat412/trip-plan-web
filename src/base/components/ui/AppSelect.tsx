'use client';

import { selectedSurface } from '@/base/theme/surfaces';

import React from 'react';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  type SelectProps,
  type SelectChangeEvent,
  Box,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import AppSelectSheet from './AppSelectSheet';
import AppSelectOptionCheckbox from './AppSelectOptionCheckbox';
import AppSelectInput from './AppSelectInput';
import useSelectMenu from '@/base/hooks/use-select-menu';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';

export interface AppSelectOption {
  value: string | number;
  label: string;
  searchText?: string;
  icon?: React.ReactNode;
}

export interface AppSelectProps extends Omit<SelectProps, 'onChange'> {
  label: string;
  emptyLabel?: string;
  options: AppSelectOption[];
  helperText?: string;
  searchable?: boolean;
  onSearchChange?: (query: string) => void;
  optionsLoading?: boolean;
  optionsError?: boolean;
  searchPlaceholder?: string;
  error?: boolean;
  variantType?: 'form' | 'filter' | 'compact';
  mobilePresentation?: 'sheet' | 'dropdown';
  showSelectedCheck?: boolean;
  onChange?: (
    event: SelectChangeEvent<unknown>,
    child: React.ReactNode,
  ) => void;
}

const AppSelectControl = ({
  label,
  emptyLabel,
  options,
  helperText,
  searchable = false,
  onSearchChange, optionsLoading = false, optionsError = false,
  searchPlaceholder,
  error,
  fullWidth,
  size = 'medium',
  value,
  variantType = 'form',
  showSelectedCheck = true,
  onChange,
  sx,
  ...selectProps
}: AppSelectProps) => {
  const labelId = React.useId();
  const menu = useSelectMenu(selectProps, variantType === 'filter' || variantType === 'compact');
  const compactMenuProps: NonNullable<SelectProps['MenuProps']> = {
    ...menu.MenuProps,
    sx: [
      {
        '& .MuiMenu-list': { p: 0.5 },
        '& .MuiMenuItem-root': { minHeight: 44, px: 1, py: 0.5, fontSize: 12 },
      },
      ...(Array.isArray(menu.MenuProps.sx) ? menu.MenuProps.sx : menu.MenuProps.sx ? [menu.MenuProps.sx] : []),
    ],
    slotProps: {
      ...menu.MenuProps.slotProps,
      paper: (ownerState) => {
        const paper = menu.MenuProps.slotProps.paper(ownerState);
        return {
          ...paper,
          sx: [
            { borderRadius: 'var(--app-radius-control)', border: 1, borderColor: 'divider' },
            ...paper.sx,
          ],
        };
      },
    },
  };
  const multiple = Boolean(selectProps.multiple);
  if (searchable && !selectProps.native) {
    return (
      <AppSelectInput
        {...selectProps}
        label={label}
        options={options}
        helperText={helperText}
        error={error}
        fullWidth={fullWidth}
        size={size}
        value={value}
        variantType={variantType}
        onChange={onChange}
        sx={sx}
        searchPlaceholder={searchPlaceholder}
        onSearchChange={onSearchChange} optionsLoading={optionsLoading} optionsError={optionsError}
      />
    );
  }

  if (variantType === 'filter') {
    const isFiltered = Array.isArray(value)
      ? value.length > 0
      : Boolean(value && value !== 'ALL' && value !== '');
    const selectedOption = options.find(
      (opt) => String(opt.value) === String(value),
    );

    return (
      <Select
        {...selectProps}
        {...menu}
        value={value ?? ''}
        onChange={onChange}
        displayEmpty
        inputProps={{ 'aria-label': label, ...selectProps.inputProps }}
        size="small"
        fullWidth={fullWidth ?? false}
        IconComponent={KeyboardArrowDownRoundedIcon}
        renderValue={(selected) => {
          if (
            !selected ||
            selected === 'ALL' ||
            selected === '' ||
            (Array.isArray(selected) && selected.length === 0)
          ) {
            return (
              <Box
                component="span"
                sx={{
                  color: 'text.secondary',
                  fontWeight: 600,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  display: 'block',
                }}
              >
                {label}
              </Box>
            );
          }
          return (
            <Box
              component="span"
              sx={{
                color: 'inherit',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 0.75,
                minWidth: 0,
                overflow: 'hidden',
              }}
            >
              {selectedOption?.icon}
              <Box
                component="span"
                sx={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  display: 'block',
                }}
              >
                {Array.isArray(selected)
                  ? selected
                      .map(
                        (item) =>
                          options.find(
                            (option) => String(option.value) === String(item),
                          )?.label ?? String(item),
                      )
                      .join(', ')
                  : selectedOption?.label || String(selected)}
              </Box>
            </Box>
          );
        }}
        MenuProps={compactMenuProps}
        sx={[(theme) => ({
          height: 44,
          minHeight: 44,
          borderRadius: 'var(--app-radius-control)',
          bgcolor: isFiltered ? 'action.selected' : 'background.paper',
          border: '1px solid',
          borderColor: isFiltered ? 'primary.main' : 'divider',
          fontSize: '13px',
          fontWeight: 600,
          transition:
            'background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease',
          '&:not(.Mui-disabled) fieldset': {
            border: 'none',
          },
          '&:not(.Mui-disabled):hover': {
            borderColor: 'primary.main',
            bgcolor: isFiltered ? 'action.selected' : 'action.hover',
          },
          '& .MuiSelect-select': {
            py: '7px !important',
            px: '12px !important',
            pr: '34px !important',
            fontSize: '13px',
            minHeight: 'unset !important',
            display: 'flex',
            alignItems: 'center',
          },
          '& .MuiSelect-icon': {
            fontSize: 18,
            right: '8px',
            color: isFiltered ? 'primary.main' : 'text.secondary',
          },
          ...(isFiltered && selectedSurface(theme)),
        }), ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
      >
        {options.map((option) => {
          const isSelected = Array.isArray(value)
            ? value.some((item) => String(item) === String(option.value))
            : String(option.value) === String(value);
          return (
            <MenuItem
              key={String(option.value)}
              value={option.value}
              selected={isSelected}
              sx={{
                display: 'flex',
                fontSize: '13px',
                fontWeight: isSelected ? 700 : 500,
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 1,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0, flex: 1 }}>
                {multiple && <AppSelectOptionCheckbox checked={isSelected} disabled={selectProps.disabled || selectProps.readOnly} />}
                {option.icon}
                <Box component="span" sx={{ minWidth: 0, whiteSpace: 'normal', overflowWrap: 'anywhere' }}>{option.label}</Box>
              </Box>
              {!multiple && isSelected && (
                <CheckRoundedIcon sx={{ fontSize: 16, color: 'primary.main', flexShrink: 0 }} />
              )}
            </MenuItem>
          );
        })}
      </Select>
    );
  }

  if (variantType === 'compact') {
    const selectedOption = options.find(
      (opt) => String(opt.value) === String(value),
    );

    return (
      <Select
        {...selectProps}
        {...menu}
        value={value ?? ''}
        onChange={onChange}
        size="small"
        fullWidth={fullWidth ?? false}
        IconComponent={KeyboardArrowDownRoundedIcon}
        renderValue={(selected) => (
          <Box
            component="span"
            sx={{
              fontWeight: 600,
              fontSize: '12px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              display: 'block',
            }}
          >
            {Array.isArray(selected)
              ? selected
                  .map(
                    (item) =>
                      options.find(
                        (option) => String(option.value) === String(item),
                      )?.label ?? String(item),
                  )
                  .join(', ')
              : selectedOption?.label || String(selected)}
          </Box>
        )}
        MenuProps={compactMenuProps}
        sx={{
          height: 32,
          minHeight: '32px !important',
          borderRadius: 'var(--app-radius-small)',
          bgcolor: 'background.paper',
          fontSize: '12px',
          fontWeight: 600,
          border: '1px solid',
          borderColor: 'divider',
          '&:not(.Mui-disabled) fieldset': {
            border: 'none',
          },
          '&:not(.Mui-disabled):hover': {
            borderColor: 'primary.main',
          },
          '& .MuiSelect-select': {
            py: '5px !important',
            px: '10px !important',
            pr: '28px !important',
            fontSize: '12px',
            minHeight: 'unset !important',
            display: 'flex',
            alignItems: 'center',
          },
          '& .MuiSelect-icon': {
            fontSize: 16,
            right: '6px',
            color: 'text.secondary',
          },
          ...sx,
        }}
      >
        {options.map((option) => {
          const isSelected = Array.isArray(value)
            ? value.some((item) => String(item) === String(option.value))
            : String(option.value) === String(value);
          return (
            <MenuItem
              key={String(option.value)}
              value={option.value}
              selected={isSelected}
              sx={{
                display: 'flex',
                fontSize: '12px',
                fontWeight: isSelected ? 700 : 500,
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 1,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, minWidth: 0, flex: 1 }}>
                {multiple && <AppSelectOptionCheckbox checked={isSelected} disabled={selectProps.disabled || selectProps.readOnly} />}
                {option.icon}
                <Box component="span" sx={{ minWidth: 0, whiteSpace: 'normal', overflowWrap: 'anywhere' }}>{option.label}</Box>
              </Box>
              {!multiple && isSelected && (
                <CheckRoundedIcon sx={{ fontSize: 15, color: 'primary.main', flexShrink: 0 }} />
              )}
            </MenuItem>
          );
        })}
      </Select>
    );
  }

  const isFullWidth = fullWidth ?? true;
  return (
    <FormControl disabled={selectProps.disabled} fullWidth={isFullWidth} error={error} size={size}>
      <InputLabel id={labelId} required={Boolean(selectProps.required) && !label.includes('*')} shrink={emptyLabel ? true : undefined}>{label}</InputLabel>
      <Select
        {...selectProps}
        {...menu}
        labelId={labelId}
        label={label}
        value={value}
        onChange={onChange}
        displayEmpty={Boolean(emptyLabel) || selectProps.displayEmpty}
        renderValue={emptyLabel && (value === '' || value === null || value === undefined)
          ? () => <Box component="span" sx={{ color: 'text.secondary' }}>{emptyLabel}</Box>
          : selectProps.renderValue ?? (showSelectedCheck && !multiple ? (selected) => {
              const option = options.find((item) => String(item.value) === String(selected));
              return (
                <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0, overflow: 'hidden', '& > .MuiSvgIcon-root': { flexShrink: 0 } }}>
                  {option?.icon}
                  <Box component="span" sx={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {option?.label ?? String(selected ?? '')}
                  </Box>
                </Box>
              );
            } : undefined)}
        sx={sx}
      >
        {options.map((option) => {
          const checked = Array.isArray(value) && value.some((item) => String(item) === String(option.value));
          return (
            <MenuItem key={String(option.value)} value={option.value}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0, flex: 1 }}>
                {multiple && <AppSelectOptionCheckbox checked={checked} disabled={selectProps.disabled || selectProps.readOnly} />}
                {option.icon}
                <Box component="span" sx={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>{option.label}</Box>
              </Box>
              {showSelectedCheck && !multiple && String(option.value) === String(value) && (
                <CheckRoundedIcon sx={{ fontSize: 18, color: 'primary.main', flexShrink: 0 }} />
              )}
            </MenuItem>
          );
        })}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};

const AppSelect = ({ mobilePresentation = 'sheet', ...props }: AppSelectProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [internalValue, setInternalValue] = React.useState<unknown>(props.defaultValue ?? (props.multiple ? [] : ''));
  const controlProps: AppSelectProps = {
    ...props,
    value: props.value !== undefined ? props.value : internalValue,
    onChange: (event, child) => {
      if (props.value === undefined) setInternalValue(event.target.value);
      props.onChange?.(event, child);
    },
  };
  if (isMobile && !props.native && mobilePresentation === 'sheet') {
    return <AppSelectSheet {...controlProps} renderTrigger={(overrides) => <AppSelectControl {...controlProps} {...overrides} />} />;
  }
  return <AppSelectControl {...controlProps} />;
};

export default AppSelect;
