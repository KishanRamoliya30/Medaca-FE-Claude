import type { ServiceCategory, ServiceItem } from '@/types/homeServices';
import categoryMakeup from '@/assets/home-services/category-makeup.svg';
import categoryHairGel from '@/assets/home-services/category-hair-gel.svg';
import categoryAirConditioner from '@/assets/home-services/category-air-conditioner.svg';
import categoryCleaning from '@/assets/home-services/category-cleaning.svg';
import categoryCarpenter from '@/assets/home-services/category-carpenter.svg';
import categoryPaintRoller from '@/assets/home-services/category-paint-roller.svg';
import serviceWashingMachine from '@/assets/home-services/service-washing-machine.png';
import heroAcRepair from '@/assets/home-services/hero-ac-repair.jpg';
import serviceIntenseBathroom from '@/assets/home-services/service-intense-bathroom.png';
import serviceClassicBathroom from '@/assets/home-services/service-classic-bathroom.png';
import serviceTapRepair from '@/assets/home-services/service-tap-repair.png';
import serviceFanRepair from '@/assets/home-services/service-fan-repair.png';
import serviceJetSpray from '@/assets/home-services/service-jet-spray.png';
import serviceFlushTank from '@/assets/home-services/service-flush-tank.png';
import serviceDrillHang from '@/assets/home-services/service-drill-hang.png';

/** Destinations not built yet (Figma prototype links to other frames). */
export const PLACEHOLDER_HREF = '#';

/** Static showcase content from the Figma "Home" frame (no backend yet). */
export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  { id: 'womenSalon', icon: categoryMakeup },
  { id: 'menSalon', icon: categoryHairGel },
  { id: 'acRepair', icon: categoryAirConditioner },
  { id: 'cleaning', icon: categoryCleaning },
  { id: 'electrician', icon: categoryCarpenter },
  { id: 'painting', icon: categoryPaintRoller },
];

export const POPULAR_SERVICES: readonly ServiceItem[] = [
  { id: 'washingMachine', image: serviceWashingMachine, price: 10.99 },
  { id: 'acRepair', image: heroAcRepair, price: 23.99 },
  { id: 'intenseBathroom', image: serviceIntenseBathroom, price: 31.99 },
  { id: 'classicBathroom', image: serviceClassicBathroom, price: 11.99 },
  { id: 'tapRepair', image: serviceTapRepair, price: 59.9 },
];

export const ALL_SERVICES: readonly ServiceItem[] = [
  { id: 'tapRepairs', image: serviceTapRepair, price: 40.9 },
  { id: 'fanRepair', image: serviceFanRepair, price: 24 },
  { id: 'jetSpray', image: serviceJetSpray, price: 89.9 },
  { id: 'flushTank', image: serviceFlushTank, price: 14.99 },
  { id: 'drillHang', image: serviceDrillHang, price: 24 },
];
