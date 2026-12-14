import React from 'react';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import GridViewIcon from '@mui/icons-material/GridView';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/features/auth/AuthContext';
import { Permission } from '@/types/auth';
import { ROUTES } from '@/routes/paths';

interface ProtectedRouteProps {
  permission: Permission;
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  permission,
  children,
}) => {
  const { t } = useTranslation();
  const { isAuthenticated, hasPermission } = useAuth();

  if (!isAuthenticated || !hasPermission(permission)) {
    return (
      <Paper
        variant="outlined"
        sx={{
          maxWidth: 680,
          mx: 'auto',
          my: 4,
          p: { xs: 3, sm: 4.5 },
          textAlign: 'center',
          backgroundColor: 'rgba(255, 255, 255, 0.94)',
          borderColor: '#f3c6c6',
          borderRadius: '1.5rem',
          boxShadow: '0 18px 50px rgba(180, 40, 40, 0.08)',
        }}
      >
        <Box
          sx={{
            width: '4.5rem',
            height: '4.5rem',
            mx: 'auto',
            mb: 2.5,
            color: '#ffffff',
            background: 'linear-gradient(135deg, #d32f2f, #c62828)',
            borderRadius: '1.2rem',
            boxShadow: '0 14px 28px rgba(211, 47, 47, 0.25)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <LockOutlinedIcon sx={{ fontSize: '2.2rem' }} />
        </Box>

        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '1.5rem', sm: '1.9rem' },
            fontWeight: 800,
            color: '#102d4e',
            mb: 1.5,
          }}
        >
          {t('auth.accessDeniedTitle', 'Access Restricted')}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: '#60758a',
            maxWidth: 540,
            mx: 'auto',
            fontSize: '1rem',
            mb: 4,
            lineHeight: 1.6,
          }}
        >
          {t(
            'auth.accessDeniedDesc',
            'Your assigned role does not have permission to view this module.',
          )}
        </Typography>

        <Button
          component={RouterLink}
          to={ROUTES.menu}
          variant="search"
          icon={<GridViewIcon fontSize="small" />}
        >
          {t('logout.returnToMenu', 'Return to Main Menu')}
        </Button>
      </Paper>
    );
  }

  return <>{children}</>;
};
