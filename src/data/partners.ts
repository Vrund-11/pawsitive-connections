import type { Partner } from '@/types';

export const partners: Partner[] = [
  {
    id: 'p1',
    name: 'Raj Mehta',
    photo: '🧔',
    rating: 4.9,
    jobsDone: 412,
    yearsExperience: 6,
    services: ['grooming'],
    bio: 'Certified groomer specializing in breed cuts and anxious pets.',
  },
  {
    id: 'p2',
    name: 'Dr. Priya Sharma',
    photo: '👩‍⚕️',
    rating: 4.8,
    jobsDone: 287,
    yearsExperience: 8,
    services: ['vet-on-call'],
    bio: 'General vet with a soft spot for senior dogs.',
  },
  {
    id: 'p3',
    name: 'Aman Patel',
    photo: '🧑',
    rating: 4.7,
    jobsDone: 198,
    yearsExperience: 4,
    services: ['grooming'],
    bio: 'Quick, calm and gentle — pets love him.',
  },
  {
    id: 'p4',
    name: 'Dr. Neha Desai',
    photo: '👩‍⚕️',
    rating: 4.9,
    jobsDone: 356,
    yearsExperience: 10,
    services: ['vet-on-call'],
    bio: 'Skin & nutrition expert.',
  },
];

export function pickPartnerFor(serviceKey: 'grooming' | 'vet-on-call'): Partner {
  const candidates = partners.filter(p => p.services.includes(serviceKey));
  return candidates[Math.floor(Math.random() * candidates.length)] ?? partners[0];
}
