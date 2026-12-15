import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import heroAcRepair from '@/assets/home-services/hero-ac-repair.jpg';
import heroCleaning from '@/assets/home-services/hero-cleaning.jpg';
import heroMassage from '@/assets/home-services/hero-massage.jpg';
import heroElectrician from '@/assets/home-services/hero-electrician.png';
import heroDot1 from '@/assets/home-services/hero-ellipse-1.svg';
import heroDot2 from '@/assets/home-services/hero-ellipse-2.svg';
import heroDot3 from '@/assets/home-services/hero-ellipse-3.svg';
import iconSearch from '@/assets/home-services/icon-magnifying-glass.svg';
import iconUsers from '@/assets/home-services/icon-users-three.svg';
import iconGear from '@/assets/home-services/icon-gear-six.svg';

/** Search has no backend yet; submitting keeps the user on the page. */
export function HeroSection() {
  const { t } = useTranslation();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  const stats = [
    {
      icon: iconUsers,
      value: t('homeServices.hero.stats.customersValue'),
      label: t('homeServices.hero.stats.customers'),
    },
    {
      icon: iconGear,
      value: t('homeServices.hero.stats.servicesValue'),
      label: t('homeServices.hero.stats.services'),
    },
  ];

  return (
    <section className="hc-hero" aria-labelledby="hc-hero-title">
      <div className="hc-container hc-hero-inner">
        <div className="hc-hero-content">
          <div className="hc-hero-intro">
            <div className="hc-hero-heading">
              <h1 id="hc-hero-title" className="hc-hero-title">
                {t('homeServices.hero.title')}
              </h1>
              <p className="hc-hero-subtitle">
                {t('homeServices.hero.subtitle')}
              </p>
            </div>
            <form className="hc-search" role="search" onSubmit={handleSubmit}>
              <img src={iconSearch} alt="" width={24} height={24} />
              <label className="hc-visually-hidden" htmlFor="hc-search-input">
                {t('homeServices.hero.searchLabel')}
              </label>
              <input
                id="hc-search-input"
                className="hc-search-input"
                name="q"
                type="search"
                placeholder={t('homeServices.hero.searchPlaceholder')}
              />
              <button className="hc-button hc-button-primary" type="submit">
                {t('homeServices.hero.searchButton')}
              </button>
            </form>
          </div>
          <ul className="hc-stats">
            {stats.map((stat) => (
              <li key={stat.label} className="hc-stat">
                <img src={stat.icon} alt="" width={34} height={34} />
                <div className="hc-stat-text">
                  <span className="hc-stat-value">{stat.value}</span>
                  <span className="hc-stat-label">{stat.label}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="hc-hero-visual" aria-hidden="true">
          <div className="hc-hero-grid">
            <img
              className="hc-hero-photo hc-hero-photo-1"
              src={heroAcRepair}
              width={1500}
              height={1500}
              alt=""
            />
            <img
              className="hc-hero-photo hc-hero-photo-2"
              src={heroCleaning}
              width={512}
              height={342}
              alt=""
            />
            <img
              className="hc-hero-photo hc-hero-photo-3"
              src={heroMassage}
              width={1000}
              height={1500}
              alt=""
            />
            <img
              className="hc-hero-photo"
              src={heroElectrician}
              alt=""
              width={580}
              height={600}
            />
          </div>
          <img
            className="hc-hero-dot hc-hero-dot-1"
            src={heroDot1}
            alt=""
            width={73}
            height={73}
          />
          <img
            className="hc-hero-dot hc-hero-dot-2"
            src={heroDot2}
            alt=""
            width={40}
            height={40}
          />
          <img
            className="hc-hero-dot hc-hero-dot-3"
            src={heroDot3}
            alt=""
            width={44}
            height={44}
          />
        </div>
      </div>
    </section>
  );
}
