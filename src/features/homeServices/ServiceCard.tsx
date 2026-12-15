import { useTranslation } from 'react-i18next';
import type { ServiceItem } from '@/types/homeServices';
import { formatPrice } from '@/utils/format';
import iconPlus from '@/assets/home-services/icon-plus.svg';

interface ServiceCardProps {
  service: ServiceItem;
}

/** "Add" has no cart backend yet; the button is rendered as designed. */
export function ServiceCard({ service }: ServiceCardProps) {
  const { t, i18n } = useTranslation();
  const name = t(`homeServices.services.items.${service.id}`);

  return (
    <article className="hc-service-card">
      <div className="hc-service-media">
        <img
          src={service.image}
          alt=""
          width={233}
          height={233}
          loading="lazy"
        />
      </div>
      <div className="hc-service-body">
        <h3 className="hc-service-title">{name}</h3>
        <div className="hc-service-footer">
          <p>
            <span className="hc-service-price-label">
              {t('homeServices.services.startsAt')}
            </span>
            <span className="hc-service-price">
              {formatPrice(service.price, i18n.language)}
            </span>
          </p>
          <button
            type="button"
            className="hc-button hc-button-outline"
            aria-label={t('homeServices.services.addLabel', { service: name })}
          >
            <img src={iconPlus} alt="" width={18} height={18} />
            {t('homeServices.services.add')}
          </button>
        </div>
      </div>
    </article>
  );
}
