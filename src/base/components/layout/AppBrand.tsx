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
          fontSize: compactOnMobile
            ? { xs: '20px', sm: showTag ? '20px' : '26px' }
            : showTag ? '20px' : '26px',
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
