'use client';

import { Box } from '@mui/material';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { selectedSurface } from '@/base/theme/surfaces';

const AppSelectedIndicator = () => (
  <Box component="span" aria-hidden="true" sx={theme => ({
    ...selectedSurface(theme), display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0, p: 0.25, borderRadius: 'var(--app-radius-badge)',
  })}>
    <StarRoundedIcon data-selection-icon sx={{ fontSize: 16, flexShrink: 0 }} />
  </Box>
);

export default AppSelectedIndicator;
