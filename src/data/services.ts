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
    id: 'pet-food',
    name: 'Pet Food',
    description: 'Premium food delivered to your door',
    icon: 'beef',
    route: '/coming-soon',
    active: false,
  },
  {
    id: 'training',
    name: 'Pet Training',
    description: 'Professional training at home',
    icon: 'graduation-cap',
    route: '/coming-soon',
    active: false,
  },
];

export const groomingServices: ServiceItem[] = [
  { id: 'bath', name: 'Full Bath & Blow Dry', description: 'Deep cleansing bath with premium shampoo', dogPrice: 699, catPrice: 899, icon: 'bath', duration: '45 min' },
  { id: 'haircut', name: 'Haircut & Styling', description: 'Breed-specific haircut & styling', dogPrice: 999, catPrice: 1199, icon: 'scissors', duration: '60 min' },
  { id: 'nails', name: 'Nail Trimming', description: 'Safe nail clipping & filing', dogPrice: 299, catPrice: 349, icon: 'hand', duration: '15 min' },
  { id: 'ear', name: 'Ear Cleaning', description: 'Gentle ear cleaning & inspection', dogPrice: 249, catPrice: 299, icon: 'ear', duration: '15 min' },
  { id: 'teeth', name: 'Teeth Brushing', description: 'Dental hygiene with pet-safe toothpaste', dogPrice: 349, catPrice: 399, icon: 'smile', duration: '20 min' },
  { id: 'spa', name: 'Full Spa Package', description: 'Bath + haircut + nails + ear + teeth', dogPrice: 1999, catPrice: 2499, icon: 'sparkles', duration: '2 hrs' },
];

export const vetOnCallServices: ServiceItem[] = [
  { id: 'checkup', name: 'General Checkup', description: 'Complete physical examination', dogPrice: 599, catPrice: 499, icon: 'stethoscope', duration: '30 min' },
  { id: 'vaccination', name: 'Vaccination', description: 'Core & non-core vaccines', dogPrice: 799, catPrice: 699, icon: 'syringe', duration: '20 min' },
  { id: 'deworming', name: 'Deworming', description: 'Internal parasite treatment', dogPrice: 399, catPrice: 349, icon: 'pill', duration: '15 min' },
  { id: 'skin', name: 'Skin Treatment', description: 'Dermatology consultation & treatment', dogPrice: 899, catPrice: 799, icon: 'shield-plus', duration: '30 min' },
];

export const atClinicServices: ServiceItem[] = [
  { id: 'clinic-checkup', name: 'Clinic Consultation', description: 'In-clinic vet consultation', dogPrice: 400, catPrice: 300, icon: 'hospital', duration: '30 min' },
  { id: 'xray', name: 'X-Ray', description: 'Digital X-ray imaging', dogPrice: 1500, catPrice: 1200, icon: 'scan', duration: '30 min' },
  { id: 'blood-test', name: 'Blood Test', description: 'Complete blood panel', dogPrice: 1200, catPrice: 1000, icon: 'droplets', duration: '20 min' },
  { id: 'surgery', name: 'Minor Surgery', description: 'Minor surgical procedures', dogPrice: 3500, catPrice: 3000, icon: 'activity', duration: '1-2 hrs' },
];

export function getServicesForType(type: string): ServiceItem[] {
  switch (type) {
    case 'grooming': return groomingServices;
    case 'vet-on-call': return vetOnCallServices;
    case 'at-clinic': return atClinicServices;
    default: return groomingServices;
  }
}

export function getServiceCategoryName(type: string): string {
  const cat = serviceCategories.find(c => c.id === type);
  return cat?.name ?? 'Service';
}
