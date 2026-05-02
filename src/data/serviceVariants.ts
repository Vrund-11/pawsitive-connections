import type { ServiceVariant, ServiceKey } from '@/types';

export const serviceVariants: ServiceVariant[] = [
  // Grooming
  { id: 'g-bath', serviceKey: 'grooming', name: 'Bath & Brush', description: 'Premium bath, blow dry, and brushing', dogPrice: 699, catPrice: 899, duration: '45 min', icon: 'bath' },
  { id: 'g-full', serviceKey: 'grooming', name: 'Full Groom', description: 'Bath + breed-specific haircut + nails + ears', dogPrice: 1499, catPrice: 1799, duration: '90 min', icon: 'scissors' },
  { id: 'g-spa', serviceKey: 'grooming', name: 'Luxury Spa', description: 'Full groom + teeth + spa massage + cologne', dogPrice: 2199, catPrice: 2599, duration: '2 hrs', icon: 'sparkles' },
  { id: 'g-nails', serviceKey: 'grooming', name: 'Nail & Paw Care', description: 'Nail trim, filing, paw moisturizing', dogPrice: 349, catPrice: 399, duration: '20 min', icon: 'hand' },

  // Vet on call
  { id: 'v-checkup', serviceKey: 'vet-on-call', name: 'General Checkup', description: 'Full physical exam at home', dogPrice: 599, catPrice: 499, duration: '30 min', icon: 'stethoscope' },
  { id: 'v-vacc', serviceKey: 'vet-on-call', name: 'Vaccination', description: 'Core / non-core vaccines', dogPrice: 799, catPrice: 699, duration: '20 min', icon: 'syringe' },
  { id: 'v-skin', serviceKey: 'vet-on-call', name: 'Skin Consultation', description: 'Dermatology assessment & plan', dogPrice: 899, catPrice: 799, duration: '30 min', icon: 'shield-plus' },
  { id: 'v-deworm', serviceKey: 'vet-on-call', name: 'Deworming', description: 'Internal parasite treatment', dogPrice: 399, catPrice: 349, duration: '15 min', icon: 'pill' },

  // At clinic
  { id: 'c-consult', serviceKey: 'at-clinic', name: 'Clinic Consultation', description: 'In-clinic vet consultation', dogPrice: 400, catPrice: 300, duration: '30 min', icon: 'hospital' },
  { id: 'c-xray', serviceKey: 'at-clinic', name: 'X-Ray', description: 'Digital X-ray imaging', dogPrice: 1500, catPrice: 1200, duration: '30 min', icon: 'scan' },
  { id: 'c-blood', serviceKey: 'at-clinic', name: 'Blood Test', description: 'Complete blood panel', dogPrice: 1200, catPrice: 1000, duration: '20 min', icon: 'droplets' },
  { id: 'c-surgery', serviceKey: 'at-clinic', name: 'Minor Surgery', description: 'Minor surgical procedures', dogPrice: 3500, catPrice: 3000, duration: '1-2 hrs', icon: 'activity' },
];

export function getVariantsForService(key: ServiceKey): ServiceVariant[] {
  return serviceVariants.filter(v => v.serviceKey === key);
}

export function getServiceLabel(key: ServiceKey): string {
  switch (key) {
    case 'grooming': return 'Pet Grooming';
    case 'vet-on-call': return 'Vet On-Call';
    case 'at-clinic': return 'At Clinic';
  }
}

export const SLOTS: { key: '10-12' | '12-2' | '2-4' | '4-6'; label: string; startHour: number }[] = [
  { key: '10-12', label: '10 AM – 12 PM', startHour: 10 },
  { key: '12-2', label: '12 PM – 2 PM', startHour: 12 },
  { key: '2-4', label: '2 PM – 4 PM', startHour: 14 },
  { key: '4-6', label: '4 PM – 6 PM', startHour: 16 },
];
