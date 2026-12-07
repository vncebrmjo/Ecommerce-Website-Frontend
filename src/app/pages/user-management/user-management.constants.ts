export interface NavLink {
  label: string;
  path: string;
}

export const userManagementNavLinks: NavLink[] = [
  { label: 'Landing Page', path: '/landing-page' },
  { label: 'Forbidden',    path: '/forbidden'    },
];

//Add feature dropdown
export const ADD_FEATURES = [
  { id: 'category', label: 'Product category' },
  { id: 'product',  label: 'Product' },
] as const;

export type AddFeatureId = (typeof ADD_FEATURES)[number]['id'];

//Role Dropdown
export const ALL_ROLES = ['SuperAdmin', 'Admin', 'Merchant', 'Customer'];

//import images
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;