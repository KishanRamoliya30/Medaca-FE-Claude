import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/routes/paths';
import { HomeCareLogo } from './HomeCareLogo';
import { PLACEHOLDER_HREF } from './content';

export function HomeCareHeader() {
  const { t } = useTranslation();

  return (
    <header className="hc-header">
      <div className="hc-container hc-header-inner">
        <Link
          className="hc-logo-link"
          to={ROUTES.homeServices}
          aria-label={t('homeServices.homeLabel')}
        >
          <HomeCareLogo alt={t('homeServices.brand')} />
        </Link>
        <div className="hc-header-actions">
          <nav className="hc-nav" aria-label={t('homeServices.nav.label')}>
            <Link
              className="hc-nav-link"
              to={ROUTES.homeServices}
              aria-current="page"
            >
              {t('homeServices.nav.home')}
            </Link>
            <a className="hc-nav-link" href={PLACEHOLDER_HREF}>
              {t('homeServices.nav.services')}
            </a>
            <a className="hc-nav-link" href={PLACEHOLDER_HREF}>
              {t('homeServices.nav.contact')}
            </a>
          </nav>
          <Link className="hc-button hc-button-primary" to={ROUTES.login}>
            {t('homeServices.nav.signIn')}
          </Link>
        </div>
      </div>
    </header>
  );
}
