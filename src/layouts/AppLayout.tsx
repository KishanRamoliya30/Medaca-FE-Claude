import { setPreferredLanguage } from '@/i18n';
import { ConfirmationDialog } from '@/components/common/ConfirmationDialog';
import { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router';
import { useTranslation } from 'react-i18next';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import LanguageIcon from '@mui/icons-material/Language';
import GridViewIcon from '@mui/icons-material/GridView';
import LogoutIcon from '@mui/icons-material/Logout';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocalHospitalOutlinedIcon from '@mui/icons-material/LocalHospitalOutlined';
import ApartmentOutlinedIcon from '@mui/icons-material/ApartmentOutlined';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import { useAuth } from '@/features/auth/AuthContext';
import { Loader } from '@/components/common/Loader';
import { ROUTES } from '@/routes/paths';

export function AppLayout() {
  const [confirmLogout, setConfirmLogout] = useState(false);
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user, isAuthenticated, isLoading, logout, canView } = useAuth();
  const [workspacesOpen, setWorkspacesOpen] = useState(false);
  const [accountAnchor, setAccountAnchor] = useState<HTMLElement | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const modules = [
    {
      key: 'doctors' as const,
      label: t('header.doctors'),
      path: ROUTES.doctorsSurvey,
      icon: <LocalHospitalOutlinedIcon fontSize="small" />,
    },
    {
      key: 'facilities' as const,
      label: t('header.facilities'),
      path: ROUTES.facilitiesSurvey,
      icon: <ApartmentOutlinedIcon fontSize="small" />,
    },
    {
      key: 'biological_data' as const,
      label: t('header.biologicalData'),
      path: ROUTES.biologicalData,
      icon: <ScienceOutlinedIcon fontSize="small" />,
    },
  ].filter((item) => canView(item.key));
  const closeAccountMenu = () => {
    setAccountAnchor(null);
    setWorkspacesOpen(false);
  };
  const initials = user?.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
  const roleLabel = user ? t(`header.roles.${user.role}`) : '';
  const toggleLanguage = async () => {
    const language = i18n.language.startsWith('ja') ? 'en' : 'ja';
    await setPreferredLanguage(language);
  };
  const handleLogout = async () => {
    setConfirmLogout(false);
    if (loggingOut) return;
    setAccountAnchor(null);
    setLoggingOut(true);
    try {
      await logout();
    } finally {
      setLoggingOut(false);
      navigate(ROUTES.login, { replace: true });
    }
  };

  return (
    <div className="app-shell">
      {(isLoading || loggingOut) && <Loader fullScreen />}
      <a className="app-skip-link" href="#main">
        {t('app.skip')}
      </a>
      <header className="app-header">
        <div className="app-header-inner">
          <Link
            className="app-brand"
            to={isAuthenticated ? ROUTES.menu : ROUTES.login}
            aria-label={t('app.homeLabel')}
          >
            <span className="app-brand-mark" aria-hidden="true">
              M
            </span>
            <span>
              {t('app.title')}
              <span className="app-brand-caption">{t('header.portal')}</span>
            </span>
          </Link>
          <div className="app-header-actions">
            <button
              className="app-header-control app-language"
              type="button"
              onClick={() => void toggleLanguage()}
              aria-label={t('header.switchLanguage')}
              title={t('header.switchLanguage')}
            >
              <LanguageIcon fontSize="small" />
              <span lang={i18n.language.startsWith('ja') ? 'en' : 'ja'}>
                {i18n.language.startsWith('ja') ? 'English' : '日本語'}
              </span>
            </button>
            {isAuthenticated && user && (
              <button
                type="button"
                id="account-trigger"
                className="app-account-trigger"
                aria-label={t('header.accountMenu', { name: user.name })}
                aria-haspopup="menu"
                aria-expanded={Boolean(accountAnchor)}
                aria-controls={accountAnchor ? 'account-menu' : undefined}
                onClick={(event) => setAccountAnchor(event.currentTarget)}
                disabled={loggingOut}
              >
                <span className="app-avatar" aria-hidden="true">
                  {initials}
                </span>
                <span className="app-account-summary">
                  <strong>{user.name}</strong>
                  <span>{roleLabel}</span>
                </span>
                <ExpandMoreIcon
                  className={
                    accountAnchor ? 'app-chevron is-open' : 'app-chevron'
                  }
                  fontSize="small"
                />
              </button>
            )}
          </div>
        </div>
      </header>
      {isAuthenticated && user && (
        <Menu
          anchorEl={accountAnchor}
          open={Boolean(accountAnchor)}
          onClose={closeAccountMenu}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          slotProps={{
            paper: { className: 'app-header-menu app-account-menu' },
            list: { id: 'account-menu', 'aria-labelledby': 'account-trigger' },
          }}
        >
          <li className="app-account-details" role="presentation">
            <span className="app-menu-eyebrow">{t('header.signedInAs')}</span>
            <strong>{user.name}</strong>
            <span className="app-account-email">{user.email}</span>
            <span
              className={`app-role-badge app-role-${user.role.toLowerCase()}`}
            >
              <VerifiedUserOutlinedIcon fontSize="inherit" />
              {roleLabel}
            </span>
          </li>
          <MenuItem
            aria-expanded={workspacesOpen}
            onClick={() => setWorkspacesOpen((open) => !open)}
          >
            <ListItemIcon>
              <ApartmentOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('header.workspaces')}</ListItemText>
            <ExpandMoreIcon
              className={workspacesOpen ? 'app-chevron is-open' : 'app-chevron'}
              fontSize="small"
            />
          </MenuItem>
          {workspacesOpen &&
            modules.map((item) => (
              <MenuItem
                className="app-workspace-option"
                key={item.key}
                component={Link}
                to={item.path}
                selected={pathname.startsWith(item.path)}
                onClick={closeAccountMenu}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText>{item.label}</ListItemText>
                <ArrowForwardIcon className="app-menu-arrow" fontSize="small" />
              </MenuItem>
            ))}
          <MenuItem
            component={Link}
            to={ROUTES.menu}
            onClick={closeAccountMenu}
          >
            <ListItemIcon>
              <GridViewIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('nav.functionMenu')}</ListItemText>
          </MenuItem>
          <MenuItem
            className="app-signout-action"
            onClick={() => {
              closeAccountMenu();
              setConfirmLogout(true);
            }}
            disabled={loggingOut}
          >
            <ListItemIcon>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('header.signOut')}</ListItemText>
          </MenuItem>
        </Menu>
      )}
      <ConfirmationDialog
        open={confirmLogout}
        title={t('logoutConfirmation.title')}
        description={t('logoutConfirmation.description')}
        confirmLabel={t('logoutConfirmation.confirm')}
        cancelLabel={t('logoutConfirmation.cancel')}
        onCancel={() => setConfirmLogout(false)}
        onConfirm={() => void handleLogout()}
      />
      <main id="main" className="app-main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="app-footer">
        <span>{t('app.title')}</span>
        <span>{t('app.footer')}</span>
      </footer>
    </div>
  );
}
