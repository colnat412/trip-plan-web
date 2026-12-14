import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import AppWordmark from '../ui/AppWordmark';

interface AppBrandProps {
  compactOnMobile?: boolean;
  showTag?: boolean;
  wordmarkOnly?: boolean;
}

const AppBrand = ({
  compactOnMobile = false,
  showTag = true,
  wordmarkOnly = false,
}: AppBrandProps) => {
  const t = useTranslations('navigation');
  return (
    <Box sx={{ minWidth: 0 }}>
      <AppWordmark
        variant={wordmarkOnly ? 'wordmark' : 'icon'}
        sx={{
          width: wordmarkOnly ? 66 : compactOnMobile ? { xs: 36, sm: 44 } : 44,
          height: wordmarkOnly ? 24 : compactOnMobile ? { xs: 36, sm: 44 } : 44,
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
