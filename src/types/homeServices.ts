export type ServiceCategoryId =
  | 'womenSalon'
  | 'menSalon'
  | 'acRepair'
  | 'cleaning'
  | 'electrician'
  | 'painting';

export type ServiceItemId =
  | 'washingMachine'
  | 'acRepair'
  | 'intenseBathroom'
  | 'classicBathroom'
  | 'tapRepair'
  | 'tapRepairs'
  | 'fanRepair'
  | 'jetSpray'
  | 'flushTank'
  | 'drillHang';

export interface ServiceCategory {
  id: ServiceCategoryId;
  icon: string;
}

export interface ServiceItem {
  id: ServiceItemId;
  image: string;
  /** Starting price in USD, as shown in the design. */
  price: number;
}
