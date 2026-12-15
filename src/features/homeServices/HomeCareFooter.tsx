import { useTranslation } from 'react-i18next';
import badgeAppStore from '@/assets/home-services/badge-app-store.svg';
import badgeGooglePlay from '@/assets/home-services/badge-google-play.svg';
import iconFacebook from '@/assets/home-services/icon-facebook.svg';
import iconInstagram from '@/assets/home-services/icon-instagram.svg';
import iconLinkedin from '@/assets/home-services/icon-linkedin.svg';
import { HomeCareLogo } from './HomeCareLogo';
import { PLACEHOLDER_HREF } from './content';

const FOOTER_COLUMNS = [
  { heading: 'company', links: ['about', 'terms', 'privacy', 'careers'] },
  {
    heading: 'customers',
    links: ['reviews', 'categories', 'blogs', 'contact'],
  },
  { heading: 'professionals', links: ['becomePartner'] },
] as const;

const SOCIAL_LINKS = [
  { key: 'facebook', icon: iconFacebook },
  { key: 'instagram', icon: iconInstagram },
  { key: 'linkedin', icon: iconLinkedin },
] as const;

export function HomeCareFooter() {
  const { t } = useTranslation();

  return (
    <footer className="hc-footer" aria-label={t('homeServices.footer.label')}>
      <div className="hc-container">
        <div className="hc-footer-top">
          <HomeCareLogo alt={t('homeServices.brand')} />
          <div className="hc-footer-columns">
            {FOOTER_COLUMNS.map((column) => (
              <nav
                key={column.heading}
                className="hc-footer-column"
                aria-label={t(`homeServices.footer.${column.heading}`)}
              >
                <h2 className="hc-footer-heading">
                  {t(`homeServices.footer.${column.heading}`)}
                </h2>
                <ul className="hc-footer-links">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a className="hc-footer-link" href={PLACEHOLDER_HREF}>
                        {t(`homeServices.footer.${link}`)}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="hc-footer-download hc-footer-column">
            <h2 className="hc-footer-heading">
              {t('homeServices.footer.download')}
            </h2>
            <div className="hc-footer-badges">
              <a href={PLACEHOLDER_HREF}>
                <img
                  src={badgeAppStore}
                  alt={t('homeServices.footer.appStore')}
                  width={120}
                  height={36}
                />
              </a>
              <a href={PLACEHOLDER_HREF}>
                <img
                  src={badgeGooglePlay}
                  alt={t('homeServices.footer.googlePlay')}
                  width={120}
                  height={36}
                />
              </a>
            </div>
          </div>
        </div>
        <div className="hc-footer-bottom">
          <p className="hc-footer-copyright">
            {t('homeServices.footer.copyright', {
              year: new Date().getFullYear(),
            })}
          </p>
          <ul
            className="hc-social"
            aria-label={t('homeServices.footer.social')}
          >
            {SOCIAL_LINKS.map((social) => (
              <li key={social.key}>
                <a
                  href={PLACEHOLDER_HREF}
                  aria-label={t(`homeServices.footer.${social.key}`)}
                >
                  <img src={social.icon} alt="" width={24} height={24} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
