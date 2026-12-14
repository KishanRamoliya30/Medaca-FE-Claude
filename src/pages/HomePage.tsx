import { ConfirmationDialog } from '@/components/common/ConfirmationDialog';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import { FunctionMenuItem } from '@/components/common/FunctionMenuItem';
import { useAuth } from '@/features/auth/AuthContext';
import { ROUTES } from '@/routes/paths';

export function HomePage() {
  const [confirmLogout, setConfirmLogout] = useState(false);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { canView, logout } = useAuth();

  const handleLogout = async () => {
    setConfirmLogout(false);
    try {
      await logout();
    } finally {
      navigate(ROUTES.login, { replace: true });
    }
  };

  return (
    <Box
      component="section"
      aria-labelledby="function-menu-title"
      sx={{
        width: 'min(100%, 790px)',
        mx: 'auto',
      }}
    >
      <ConfirmationDialog
        open={confirmLogout}
        title={t('logoutConfirmation.title')}
        description={t('logoutConfirmation.description')}
        confirmLabel={t('logoutConfirmation.confirm')}
        cancelLabel={t('logoutConfirmation.cancel')}
        onCancel={() => setConfirmLogout(false)}
        onConfirm={() => void handleLogout()}
      />
      <Box
        component="header"
        sx={{
          textAlign: 'center',
          mb: { xs: 4, sm: 5, md: 6 },
          maxWidth: 680,
          mx: 'auto',
        }}
      >
        <Chip
          label={t('menu.eyebrow')}
          size="small"
          sx={{
            color: '#075ec5',
            backgroundColor: '#e6f2ff',
            border: '1px solid #cbe4ff',
            borderRadius: '999px',
            fontSize: '0.78rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            mb: 1.5,
          }}
        />

        <Typography
          variant="h1"
          id="function-menu-title"
          sx={{
            fontSize: { xs: '1.8rem', sm: '2.5rem', md: '3.2rem' },
            fontWeight: 800,
            color: '#102d4e',
            my: 1,
            letterSpacing: '-0.04em',
          }}
        >
          {t('menu.title')}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: '#60758a',
            maxWidth: 620,
            mx: 'auto',
            fontSize: '1.05rem',
          }}
        >
          {t('menu.description')}
        </Typography>
      </Box>

      <Box
        component="nav"
        aria-label={t('menu.navigation')}
        sx={{
          display: 'grid',
          gap: 2,
        }}
      >
        <FunctionMenuItem
          description={t('menu.doctors.description')}
          icon="doctor"
          title={t('menu.doctors.title')}
          to={ROUTES.doctorsSurvey}
          restricted={!canView('doctors')}
        />
        <FunctionMenuItem
          description={t('menu.facilities.description')}
          icon="building"
          title={t('menu.facilities.title')}
          to={ROUTES.facilitiesSurvey}
          restricted={!canView('facilities')}
        />
        <FunctionMenuItem
          description={t('menu.biologicalData.description')}
          icon="database"
          title={t('menu.biologicalData.title')}
          to={ROUTES.biologicalData}
          restricted={!canView('biological_data')}
        />
        <FunctionMenuItem
          description={t('menu.logout.description')}
          icon="logout"
          title={t('menu.logout.title')}
          onClick={() => setConfirmLogout(true)}
          variant="logout"
        />
      </Box>
    </Box>
  );
}
