'use client';

import { Stack, Typography } from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import RadioButtonUncheckedRoundedIcon from '@mui/icons-material/RadioButtonUncheckedRounded';
import { useTranslations } from 'next-intl';
import { getPasswordCriteria } from '@/base/utils/password';

interface AppPasswordRequirementsProps {
  password: string;
  id?: string;
}

const AppPasswordRequirements = ({ password, id }: AppPasswordRequirementsProps) => {
  const t = useTranslations('passwordRequirements');
  return (
    <Stack component="ul" id={id} aria-label={t('label')} spacing={0.5} sx={{ p: 0, m: 0, listStyle: 'none' }}>
      {getPasswordCriteria(password).map(({ id: criterion, met }) => (
        <Stack component="li" key={criterion} direction="row" spacing={0.75}
          aria-label={`${t(criterion)}: ${t(met ? 'met' : 'notMet')}`}
          sx={{ alignItems: 'center', color: met ? 'success.main' : 'text.secondary' }}>
          {met ? <CheckCircleRoundedIcon aria-hidden sx={{ fontSize: 16 }} />
            : <RadioButtonUncheckedRoundedIcon aria-hidden sx={{ fontSize: 16 }} />}
          <Typography component="span" sx={{ fontSize: 12 }}>{t(criterion)}</Typography>
        </Stack>
      ))}
    </Stack>
  );
};

export default AppPasswordRequirements;
