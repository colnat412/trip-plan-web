'use client';

import { useId, type ReactNode } from 'react';
import { Stack, Typography } from '@mui/material';
import AppCard from '@/base/components/ui/AppCard';

interface AppPreferenceGroupProps {
  title: string;
  children: ReactNode;
}

export default function AppPreferenceGroup({ title, children }: AppPreferenceGroupProps) {
  const titleId = useId();

  return (
    <Stack component="section" aria-labelledby={titleId} spacing={0.75} sx={{ minWidth: 0 }}>
      <Typography id={titleId} component="h2" sx={{ px: 0.5, fontSize: 12, fontWeight: 500, color: 'text.secondary' }}>
        {title}
      </Typography>
      <AppCard variant="outlined" sx={{ padding: { xs: 0, sm: 0 } }}
        contentSx={{ display: 'flex', flexDirection: 'column', minWidth: 0, px: 1.5, py: 0.5 }}>
        {children}
      </AppCard>
    </Stack>
  );
}
