import type { ServiceCategory, ServiceItem } from '@/types';

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'grooming',
    name: 'Pet Grooming',
    description: 'Bath, haircut, nail trim & more at your doorstep',
    icon: 'scissors',
    route: '/book/grooming',
    active: true,
  },
  {
    id: 'vet-on-call',
    name: 'Vet On-Call',
    description: 'Expert vet visits your home for checkups',
    icon: 'stethoscope',
    route: '/book/vet-on-call',
    active: true,
  },
  {
    id: 'at-clinic',
    name: 'At Clinic',
    description: 'Visit our partner clinics near you',
    icon: 'hospital',
    route: '/book/at-clinic',
    active: true,
  },
  {
    id: 'pet-accessories',
    name: 'Pet Accessories',
    description: 'Toys, beds, collars & more',
    icon: 'shopping-bag',
    route: '/accessories',
    active: false,
  },
  {
    id: 'pet-food',
    name: 'Pet Food',
    description: 'Curated nutrition for your pet',
    icon: 'utensils',
    route: '/pet-food',
    active: false,
  },
];

// Legacy shape kept for any old imports — booking variants now live in serviceVariants.ts
export const groomingServices: ServiceItem[] = [];
export const vetOnCallServices: ServiceItem[] = [];
export const atClinicServices: ServiceItem[] = [];

export function getServicesForType(type: string): ServiceItem[] {
  return [];
}

export function getServiceCategoryName(type: string): string {
  const cat = serviceCategories.find(c => c.id === type);
  return cat?.name ?? 'Service';
}
