import React from 'react';
import { Navigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Alert from '@mui/material/Alert';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import SecurityIcon from '@mui/icons-material/Security';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/features/auth/AuthContext';
import { ROUTES } from '@/routes/paths';

export const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const { isAuthenticated, loginWithSSO, isLoading, authError, clearError } =
    useAuth();

  if (isAuthenticated) {
    return <Navigate to={ROUTES.menu} replace />;
  }

  const handleSSOLogin = async () => {
    try {
      await loginWithSSO();
    } catch {
      // Error handled in AuthContext authError state
    }
  };

  return (
    <Box
      sx={{
        minHeight: '75vh',
        display: 'grid',
        placeItems: 'center',
        py: { xs: 2, sm: 4 },
      }}
    >
      <Paper
        variant="outlined"
        sx={{
          maxWidth: 520,
          width: '100%',
          p: { xs: 3, sm: 4.5, md: 5 },
          textAlign: 'center',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderColor: '#d9e4ee',
          borderRadius: '1.75rem',
          boxShadow: '0 24px 60px rgba(22, 67, 111, 0.14)',
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Medaca Logo Badge */}
        <Box
          sx={{
            width: '4.8rem',
            height: '4.8rem',
            mx: 'auto',
            mb: 3,
            color: '#ffffff',
            background: 'linear-gradient(135deg, #0878f9, #05aeb8)',
            borderRadius: '1.4rem',
            boxShadow: '0 16px 36px rgba(8, 120, 249, 0.3)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <Typography variant="h3" sx={{ fontWeight: 800, color: '#ffffff' }}>
            M
          </Typography>
        </Box>

        <Chip
          icon={<SecurityIcon style={{ fontSize: 15 }} />}
          label={t('auth.ssoEyebrow')}
          size="small"
          sx={{
            color: '#075ec5',
            backgroundColor: '#e6f2ff',
            border: '1px solid #cbe4ff',
            borderRadius: '999px',
            fontSize: '0.72rem',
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
            mb: 1,
            letterSpacing: '-0.03em',
          }}
        >
          {t('app.title')}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: '#60758a',
            fontSize: '1rem',
            mb: 3,
            lineHeight: 1.5,
          }}
        >
          {t('auth.loginSubtitle')}
        </Typography>

        {authError && (
          <Alert
            severity="error"
            closeText={t('common.close')}
            onClose={clearError}
            sx={{
              mb: 3,
              textAlign: 'left',
              borderRadius: '0.75rem',
              fontSize: '0.85rem',
            }}
          >
            {authError}
          </Alert>
        )}

        {/* Primary MS SSO Login Action */}
        <Button
          type="button"
          onClick={handleSSOLogin}
          variant="search"
          disabled={isLoading}
          icon={<LockOutlinedIcon fontSize="small" />}
          sx={{
            width: '100%',
            py: 1.6,
            fontSize: '1.05rem',
            fontWeight: 750,
            borderRadius: '1rem',
            background: 'linear-gradient(135deg, #0878f9, #05aeb8)',
            boxShadow: '0 12px 28px rgba(8, 120, 249, 0.28)',
            '&:hover': {
              background: 'linear-gradient(135deg, #0765d4, #04929b)',
              boxShadow: '0 16px 36px rgba(8, 120, 249, 0.36)',
            },
          }}
        >
          {isLoading ? t('auth.signingIn') : t('auth.signInSSO')}
        </Button>
      </Paper>
    </Box>
  );
};
