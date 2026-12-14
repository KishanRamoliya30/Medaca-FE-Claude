import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';

export function EmptyState() {
  const { t } = useTranslation();
  return (
    <Typography
      role="status"
      sx={{ color: 'text.secondary', p: 2, textAlign: 'center' }}
    >
      {t('common.empty')}
    </Typography>
  );
}
