import '@fontsource/alexandria/400.css';
import '@fontsource/alexandria/500.css';
import '@fontsource/alexandria/700.css';
import '@fontsource/figtree/600.css';
import { useTranslation } from 'react-i18next';
import { HomeCareHeader } from '@/features/homeServices/HomeCareHeader';
import { HeroSection } from '@/features/homeServices/HeroSection';
import { CategoryGrid } from '@/features/homeServices/CategoryGrid';
import { ServiceRail } from '@/features/homeServices/ServiceRail';
import { JoinBanner } from '@/features/homeServices/JoinBanner';
import { HomeCareFooter } from '@/features/homeServices/HomeCareFooter';
import {
  ALL_SERVICES,
  POPULAR_SERVICES,
} from '@/features/homeServices/content';

/** Public HomeCare landing page (Figma: Project Home Services / Home). */
export function HomeServicesPage() {
  const { t } = useTranslation();

  return (
    <div className="hc-page">
      <a className="app-skip-link" href="#hc-main">
        {t('homeServices.skip')}
      </a>
      <HomeCareHeader />
      <main id="hc-main" tabIndex={-1}>
        <HeroSection />
        <CategoryGrid />
        <ServiceRail
          id="popular"
          title={t('homeServices.services.popular')}
          services={POPULAR_SERVICES}
        />
        <ServiceRail
          id="all"
          title={t('homeServices.services.all')}
          services={ALL_SERVICES}
        />
        <JoinBanner />
      </main>
      <HomeCareFooter />
    </div>
  );
}
