import type { ServiceCategory, ServiceItem } from '@/types';

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'grooming',
    name: 'Pet Grooming',
    description: 'Spa-level pampering at your doorstep',
    icon: 'scissors',
    route: '/book/grooming',
    active: true,
  },
  {
    id: 'vet-consultation',
    name: 'Vet Consultation',
    description: 'At-home visits or in-clinic appointments',
    icon: 'stethoscope',
    route: '/vet',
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

export function getServicesForType(_type: string): ServiceItem[] {
  return [];
}

export function getServiceCategoryName(type: string): string {
  if (type === 'vet-on-call') return 'Vet On-Call';
  if (type === 'at-clinic') return 'At Clinic';
  const cat = serviceCategories.find(c => c.id === type);
  return cat?.name ?? 'Service';
}
