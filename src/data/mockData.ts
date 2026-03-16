import type { Booking, Pet, Address } from '@/types';

// No sample pets/addresses for new users — they start fresh
export const samplePets: Pet[] = [];
export const sampleAddresses: Address[] = [];

export const sampleBookings: Booking[] = [
  {
    id: 'b1',
    serviceType: 'grooming',
    pets: [{ id: 'p1', name: 'Bruno', type: 'dog', breed: 'Golden Retriever', age: 3, weight: 30 }],
    services: [{ id: 'spa', name: 'Full Spa Package', description: 'Bath + haircut + nails + ear + teeth', dogPrice: 1999, catPrice: 2499, icon: 'sparkles', duration: '2 hrs' }],
    address: { id: 'a1', label: 'Home', house: 'A-201, Shivalik Tower', area: 'Satellite Road', city: 'Ahmedabad', state: 'Gujarat', pincode: '380015' },
    date: '2026-03-15',
    time: '10:00 AM',
    status: 'upcoming',
    total: 1999,
    partnerName: 'Raj Grooming Studio',
  },
  {
    id: 'b2',
    serviceType: 'vet-on-call',
    pets: [{ id: 'p2', name: 'Whiskers', type: 'cat', breed: 'Persian', age: 2, weight: 4 }],
    services: [{ id: 'checkup', name: 'General Checkup', description: 'Complete physical examination', dogPrice: 599, catPrice: 499, icon: 'stethoscope', duration: '30 min' }],
    address: { id: 'a1', label: 'Home', house: 'A-201, Shivalik Tower', area: 'Satellite Road', city: 'Ahmedabad', state: 'Gujarat', pincode: '380015' },
    date: '2026-03-10',
    time: '2:00 PM',
    status: 'completed',
    total: 499,
    partnerName: 'Dr. Priya Sharma',
  },
];

export const dogBreeds = ['Labrador', 'Golden Retriever', 'German Shepherd', 'Pug', 'Beagle', 'Shih Tzu', 'Husky', 'Rottweiler', 'Pomeranian', 'Indian Pariah'];
export const catBreeds = ['Persian', 'Siamese', 'Maine Coon', 'British Shorthair', 'Bengal', 'Ragdoll', 'Indian Domestic'];
