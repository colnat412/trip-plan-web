import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import AppWordmark from '../ui/AppWordmark';

interface AppBrandProps {
  compactOnMobile?: boolean;
  showTag?: boolean;
}

const AppBrand = ({
  compactOnMobile = false,
  showTag = true,
}: AppBrandProps) => {
  const t = useTranslations('navigation');
  return (
    <Box sx={{ minWidth: 0 }}>
      <AppWordmark
        sx={{
          width: compactOnMobile ? { xs: 36, sm: 44 } : 44,
          height: compactOnMobile ? { xs: 36, sm: 44 } : 44,
        }}
      />
      {showTag ? (
        <Typography
          variant="caption"
          sx={{ color: 'primary.main', lineHeight: 1 }}
        >
          {t('brandTag')}
        </Typography>
      ) : null}
    </Box>
  );
};

export default AppBrand;
