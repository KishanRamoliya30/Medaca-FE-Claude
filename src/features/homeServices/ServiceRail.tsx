import { useTranslation } from 'react-i18next';
import type { ServiceItem } from '@/types/homeServices';
import iconArrowRight from '@/assets/home-services/icon-arrow-right-primary.svg';
import { PLACEHOLDER_HREF } from './content';
import { ScrollRail } from './ScrollRail';
import { ServiceCard } from './ServiceCard';

interface ServiceRailProps {
  id: string;
  title: string;
  services: readonly ServiceItem[];
}

export function ServiceRail({ id, title, services }: ServiceRailProps) {
  const { t } = useTranslation();
  const titleId = `hc-${id}-title`;

  return (
    <section className="hc-section" aria-labelledby={titleId}>
      <div className="hc-container">
        <div className="hc-section-header">
          <h2 id={titleId} className="hc-section-title">
            {title}
          </h2>
          <a
            className="hc-button hc-button-outline"
            href={PLACEHOLDER_HREF}
            aria-label={t('homeServices.services.seeMoreLabel', {
              section: title,
            })}
          >
            {t('homeServices.services.seeMore')}
            <img src={iconArrowRight} alt="" width={18} height={18} />
          </a>
        </div>
        <ScrollRail
          trackClassName="hc-service-track"
          nextLabel={t('homeServices.services.next', { section: title })}
        >
          {services.map((service) => (
            <li key={service.id} className="hc-rail-item">
              <ServiceCard service={service} />
            </li>
          ))}
        </ScrollRail>
      </div>
    </section>
  );
}
