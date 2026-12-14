export type UserRole = 'SALES_REP' | 'HQ_MEMBER' | 'MEDICAL_AFFAIRS' | 'ADMIN';

export type Permission =
  | 'doctors:view'
  | 'doctors:export'
  | 'facilities:view'
  | 'facilities:export'
  | 'biological_data:view'
  | 'biological_data:export';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  permissions: Permission[];
  avatar?: string;
}

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  SALES_REP: [
    'doctors:view',
    'doctors:export',
    'facilities:view',
    'facilities:export',
  ],
  HQ_MEMBER: [
    'doctors:view',
    'doctors:export',
    'facilities:view',
    'facilities:export',
    'biological_data:view',
    'biological_data:export',
  ],
  MEDICAL_AFFAIRS: ['biological_data:view', 'biological_data:export'],
  ADMIN: [
    'doctors:view',
    'doctors:export',
    'facilities:view',
    'facilities:export',
    'biological_data:view',
    'biological_data:export',
  ],
};
