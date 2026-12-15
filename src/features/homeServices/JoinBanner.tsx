import { useTranslation } from 'react-i18next';
import joinPartner from '@/assets/home-services/join-partner.png';
import joinDot1 from '@/assets/home-services/banner-ellipse-1.svg';
import joinDot2 from '@/assets/home-services/banner-ellipse-2.svg';
import joinDot3 from '@/assets/home-services/banner-ellipse-3.svg';
import { PLACEHOLDER_HREF } from './content';

export function JoinBanner() {
  const { t } = useTranslation();

  return (
    <section className="hc-join" aria-labelledby="hc-join-title">
      <div className="hc-container hc-join-inner">
        <div className="hc-join-card">
          <span className="hc-join-shape" aria-hidden="true" />
          <img
            className="hc-join-dot hc-join-dot-1"
            src={joinDot1}
            alt=""
            width={28}
            height={28}
          />
          <img
            className="hc-join-dot hc-join-dot-2"
            src={joinDot2}
            alt=""
            width={22}
            height={22}
          />
          <img
            className="hc-join-dot hc-join-dot-3"
            src={joinDot3}
            alt=""
            width={11}
            height={11}
          />
          <div className="hc-join-content">
            <div className="hc-join-text">
              <h2 id="hc-join-title" className="hc-join-title">
                {t('homeServices.join.title')}
              </h2>
              <p className="hc-join-subtitle">
                {t('homeServices.join.subtitle')}
              </p>
            </div>
            <a className="hc-button hc-button-accent" href={PLACEHOLDER_HREF}>
              {t('homeServices.join.cta')}
            </a>
          </div>
        </div>
        <div className="hc-join-figure" aria-hidden="true">
          <img
            src={joinPartner}
            alt=""
            width={2000}
            height={1333}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
