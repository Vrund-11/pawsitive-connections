import { addDays, format, subDays } from 'date-fns';
import type { Booking, Pet, Address, User } from '@/types';
import { partners } from '@/data/partners';
import { serviceVariants } from '@/data/serviceVariants';
import { clinics } from '@/data/clinics';

const SEED_KEY = 'canovet_seeded_v2';

const mockPets: Pet[] = [
  { id: 'pet-bruno', name: 'Bruno', type: 'dog', breed: 'Labrador', age: 3, weight: 28 },
  { id: 'pet-mia',   name: 'Mia',   type: 'cat', breed: 'Persian',  age: 2, weight: 4 },
];

const mockAddress: Address = {
  id: 'addr-home',
  label: 'Home',
  house: 'A-302, Sunrise Heights',
  area: 'Satellite',
  city: 'Ahmedabad',
  state: 'Gujarat',
  pincode: '380015',
};

function ensureUser() {
  const raw = localStorage.getItem('canovet_current_user');
  if (raw) return;
  const user: User = {
    name: 'Aarav',
    phone: '9876543210',
    pets: mockPets,
    addresses: [mockAddress],
  };
  localStorage.setItem('canovet_current_user', JSON.stringify(user));
  const all = JSON.parse(localStorage.getItem('canovet_users') || '{}');
  all[user.phone] = user;
  localStorage.setItem('canovet_users', JSON.stringify(all));
}

function buildBookings(): Booking[] {
  const t = new Date();
  const fmt = (d: Date) => format(d, 'yyyy-MM-dd');

  const grBath = serviceVariants.find(v => v.id === 'g-bath')!;
  const grFull = serviceVariants.find(v => v.id === 'g-full')!;
  const vCheck = serviceVariants.find(v => v.id === 'v-checkup')!;
  const vVacc  = serviceVariants.find(v => v.id === 'v-vacc')!;
  const cConsult = serviceVariants.find(v => v.id === 'c-consult')!;
  const cBlood = serviceVariants.find(v => v.id === 'c-blood')!;

  const [bruno, mia] = mockPets;
  const [p1, p2, p3, p4] = partners;

  return [
    {
      id: 'bk-past-1',
      code: 'CNV-PA01',
      serviceKey: 'grooming',
      pets: [bruno],
      variant: grBath,
      slot: { date: fmt(subDays(t, 21)), slot: '10-12' },
      address: mockAddress,
      partner: p1,
      paymentMethod: 'online',
      total: grBath.dogPrice,
      status: 'completed',
      createdAt: subDays(t, 22).toISOString(),
      rating: { stars: 5, comment: 'Bruno loved the bath!' },
    },
    {
      id: 'bk-past-2',
      code: 'CNV-PA02',
      serviceKey: 'grooming',
      pets: [bruno],
      variant: grFull,
      slot: { date: fmt(subDays(t, 10)), slot: '2-4' },
      address: mockAddress,
      partner: p1,
      paymentMethod: 'cod',
      total: grFull.dogPrice,
      status: 'completed',
      createdAt: subDays(t, 11).toISOString(),
    },
    {
      id: 'bk-past-3',
      code: 'CNV-PA03',
      serviceKey: 'vet-on-call',
      pets: [mia],
      variant: vCheck,
      slot: { date: fmt(subDays(t, 35)), slot: '12-2' },
      address: mockAddress,
      partner: p2,
      paymentMethod: 'online',
      total: vCheck.catPrice,
      status: 'completed',
      createdAt: subDays(t, 36).toISOString(),
      rating: { stars: 4, comment: 'Very gentle with Mia.' },
    },
    {
      id: 'bk-past-4',
      code: 'CNV-PA04',
      serviceKey: 'vet-on-call',
      pets: [bruno, mia],
      variant: vVacc,
      slot: { date: fmt(subDays(t, 60)), slot: '4-6' },
      address: mockAddress,
      partner: p4,
      paymentMethod: 'online',
      total: vVacc.dogPrice + vVacc.catPrice,
      status: 'completed',
      createdAt: subDays(t, 61).toISOString(),
      rating: { stars: 5 },
    },
    {
      id: 'bk-past-5',
      code: 'CNV-PA05',
      serviceKey: 'at-clinic',
      pets: [bruno],
      variant: cConsult,
      slot: { date: fmt(subDays(t, 14)), slot: '10-12' },
      clinic: clinics[0],
      paymentMethod: 'cod',
      total: cConsult.dogPrice,
      status: 'completed',
      createdAt: subDays(t, 15).toISOString(),
    },
    {
      id: 'bk-past-6',
      code: 'CNV-PA06',
      serviceKey: 'at-clinic',
      pets: [bruno],
      variant: cBlood,
      slot: { date: fmt(subDays(t, 4)), slot: '12-2' },
      clinic: clinics[0],
      paymentMethod: 'online',
      total: cBlood.dogPrice,
      status: 'completed',
      createdAt: subDays(t, 5).toISOString(),
    },
    {
      id: 'bk-up-1',
      code: 'CNV-UP01',
      serviceKey: 'grooming',
      pets: [mia],
      variant: grBath,
      slot: { date: fmt(addDays(t, 4)), slot: '12-2' },
      address: mockAddress,
      partner: p3,
      paymentMethod: 'online',
      total: grBath.catPrice,
      status: 'upcoming',
      createdAt: subDays(t, 1).toISOString(),
    },
  ];
}

export function seedMockDataOnce() {
  try {
    // Always make sure mock bookings exist so the rebook-from-past flow is demonstrable.
    const existing = JSON.parse(localStorage.getItem('canovet_bookings') || '[]');
    if (!Array.isArray(existing) || existing.length === 0) {
      localStorage.setItem('canovet_bookings', JSON.stringify(buildBookings()));
    }
    // Mark seeded so we know first-run setup is done (but bookings are reseeded if cleared).
    localStorage.setItem(SEED_KEY, '1');
  } catch {
    // ignore
  }
}
