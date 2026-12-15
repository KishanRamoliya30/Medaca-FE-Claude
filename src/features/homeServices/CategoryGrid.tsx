import { useTranslation } from 'react-i18next';
import { PLACEHOLDER_HREF, SERVICE_CATEGORIES } from './content';
import { ScrollRail } from './ScrollRail';

export function CategoryGrid() {
  const { t } = useTranslation();

  return (
    <section className="hc-section" aria-labelledby="hc-categories-title">
      <div className="hc-container">
        <h2
          id="hc-categories-title"
          className="hc-section-title hc-section-title-center"
        >
          {t('homeServices.categories.title')}
        </h2>
        <ScrollRail
          trackClassName="hc-category-track"
          nextLabel={t('homeServices.categories.next')}
        >
          {SERVICE_CATEGORIES.map((category) => (
            <li key={category.id}>
              <a className="hc-category" href={PLACEHOLDER_HREF}>
                <span className="hc-category-icon">
                  <img src={category.icon} alt="" height={64} />
                </span>
                <span className="hc-category-label">
                  {t(`homeServices.categories.items.${category.id}`)}
                </span>
              </a>
            </li>
          ))}
        </ScrollRail>
      </div>
    </section>
  );
}
