'use client';

import { TextField, type TextFieldProps } from '@mui/material';

export interface AppTextFieldProps extends Omit<TextFieldProps, 'variant'> {
  variant?: 'outlined' | 'filled' | 'standard';
  variantType?: 'form' | 'search';
}

const AppTextField = ({
  fullWidth = true,
  size = 'medium',
  variant = 'outlined',
  variantType = 'form',
  sx,
  ...textFieldProps
}: AppTextFieldProps) => {
  const searchSx =
    variantType === 'search'
      ? {
          '& .MuiOutlinedInput-root.MuiInputBase-root': {
            borderRadius: 'var(--app-radius-control)',
            bgcolor: 'background.paper',
            height: 44,
            minHeight: 44,
            fontSize: { xs: '16px', sm: '13px' },
            '&.MuiInputBase-adornedStart': {
              paddingLeft: '14px',
            },
            '&.MuiAutocomplete-inputRoot': {
              paddingTop: 0,
              paddingBottom: 0,
            },
            '& .MuiInputAdornment-positionStart': {
              color: 'text.secondary',
              marginRight: 1,
              '& .MuiSvgIcon-root': { fontSize: 18 },
            },
            '& fieldset': {
              borderColor: 'divider',
              ...(!textFieldProps.label && {
                // Unlabelled search fields need no space for MUI's floating legend.
                top: 0,
                '& legend': { display: 'none' },
              }),
            },
            '&:not(.Mui-error):not(.Mui-disabled):hover fieldset': {
              borderColor: 'primary.main',
            },
            '&.Mui-focused fieldset': {
              borderColor: 'primary.main',
              borderWidth: '1.5px',
            },
          },
          '& .MuiOutlinedInput-input': {
            py: '8px !important',
            px: '6px !important',
            fontSize: { xs: '16px', sm: '13px' },
          },
        }
      : undefined;

  return (
    <TextField
      {...textFieldProps}
      fullWidth={fullWidth}
      size={size}
      variant={variant}
      sx={[searchSx ?? {}, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
    />
  );
};

export default AppTextField;
