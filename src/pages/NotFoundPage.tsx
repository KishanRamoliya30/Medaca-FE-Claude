import React from 'react';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import GridViewIcon from '@mui/icons-material/GridView';
import SearchOffOutlinedIcon from '@mui/icons-material/SearchOffOutlined';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/features/auth/AuthContext';
import { ROUTES } from '@/routes/paths';

export const NotFoundPage: React.FC = () => {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();

  return (
    <Box
      sx={{
        minHeight: '70vh',
        display: 'grid',
        placeItems: 'center',
        py: { xs: 2, sm: 4 },
      }}
    >
      <Paper
        variant="outlined"
        sx={{
          maxWidth: 580,
          width: '100%',
          p: { xs: 3.5, sm: 5 },
          textAlign: 'center',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderColor: '#d9e4ee',
          borderRadius: '1.75rem',
          boxShadow: '0 24px 60px rgba(22, 67, 111, 0.12)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <Box
          sx={{
            width: '5.2rem',
            height: '5.2rem',
            mx: 'auto',
            mb: 2.5,
            color: '#ffffff',
            background: 'linear-gradient(135deg, #0878f9, #05aeb8)',
            borderRadius: '1.5rem',
            boxShadow: '0 16px 36px rgba(8, 120, 249, 0.28)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <SearchOffOutlinedIcon sx={{ fontSize: '2.6rem' }} />
        </Box>

        <Chip
          label="404 ERROR"
          size="small"
          sx={{
            color: '#c2410c',
            backgroundColor: '#fff7ed',
            border: '1px solid #ffedd5',
            borderRadius: '999px',
            fontSize: '0.75rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            mb: 2,
          }}
        />

        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '1.8rem', sm: '2.4rem' },
            fontWeight: 800,
            color: '#102d4e',
            mb: 1.5,
            letterSpacing: '-0.03em',
          }}
        >
          {t('notFound.title', 'Page Not Found')}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: '#60758a',
            fontSize: '1rem',
            mb: 4,
            lineHeight: 1.6,
            maxWidth: 460,
            mx: 'auto',
          }}
        >
          {t(
            'notFound.description',
            'The page you are looking for does not exist or has been moved to another location.',
          )}
        </Typography>

        <Button
          component={RouterLink}
          to={isAuthenticated ? ROUTES.menu : ROUTES.login}
          variant="search"
          icon={<GridViewIcon fontSize="small" />}
          sx={{
            px: 3,
            py: 1.2,
            fontSize: '0.95rem',
            fontWeight: 750,
            borderRadius: '0.85rem',
          }}
        >
          {isAuthenticated
            ? t('notFound.returnToMenu', 'Return to Main Menu')
            : t('notFound.returnToLogin', 'Return to Login')}
        </Button>
      </Paper>
    </Box>
  );
};
