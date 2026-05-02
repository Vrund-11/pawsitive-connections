export type PetType = 'dog' | 'cat';

export type ServiceKey = 'grooming' | 'vet-on-call' | 'at-clinic';

export type SlotKey = '10-12' | '12-2' | '2-4' | '4-6';

export interface Pet {
  id: string;
  name: string;
  type: PetType;
  breed: string;
  age: number;
  weight: number;
  notes?: string;
  photo?: string; // base64 data URL
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  route: string;
  active: boolean;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  dogPrice: number;
  catPrice: number;
  icon: string;
  duration: string;
}

/** A bookable variant for a service category (e.g. "Bath & Brush") */
export interface ServiceVariant {
  id: string;
  serviceKey: ServiceKey;
  name: string;
  description: string;
  dogPrice: number;
  catPrice: number;
  duration: string;
  icon: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: number;
  rating: number;
  avatar: string;
}

export interface Address {
  id: string;
  label: string;
  house: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  rating: number;
  timing: string;
  distance: string;
  city: string;
  services?: string[];
  photo?: string;
}

export interface LocationOption {
  name: string;
  active: boolean;
}

export interface Slot {
  date: string; // ISO yyyy-MM-dd
  slot: SlotKey;
}

export interface Partner {
  id: string;
  name: string;
  photo: string; // emoji or URL
  rating: number;
  jobsDone: number;
  yearsExperience: number;
  services: ServiceKey[];
  bio?: string;
}

export type PaymentMethod = 'online' | 'cod';

export interface BookingDraft {
  serviceKey: ServiceKey | null;
  pets: Pet[];
  variant: ServiceVariant | null;
  slot: Slot | null;
  address: Address | null;
  clinic: Clinic | null;
  paymentMethod: PaymentMethod | null;
  partner: Partner | null; // pre-locked when rebooking
  lockedPartner: boolean;
}

export interface RatingFeedback {
  stars: number;
  comment?: string;
}

export type ComplaintCategory =
  | 'Late'
  | 'Pet handling'
  | 'Pricing'
  | 'Communication'
  | 'Other';

export type ComplaintSeverity = 'low' | 'medium' | 'high';

export interface Complaint {
  id: string;
  bookingId: string;
  category: ComplaintCategory;
  severity: ComplaintSeverity;
  description: string;
  photos?: string[];
  createdAt: string;
}

export interface Booking {
  id: string;
  code: string; // e.g. CNV-2A9F
  serviceKey: ServiceKey;
  pets: Pet[];
  variant: ServiceVariant;
  slot: Slot;
  address?: Address;
  clinic?: Clinic;
  partner?: Partner;
  doctor?: Doctor;
  paymentMethod: PaymentMethod;
  total: number;
  status: 'upcoming' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: string;
  rating?: RatingFeedback;
  complaint?: Complaint;
}

export interface User {
  name: string;
  phone: string;
  pets: Pet[];
  addresses: Address[];
}

export function calcTotal(pets: Pet[], variant: ServiceVariant | null): number {
  if (!variant || pets.length === 0) return 0;
  return pets.reduce(
    (sum, p) => sum + (p.type === 'dog' ? variant.dogPrice : variant.catPrice),
    0,
  );
}

/** Legacy multi-service total (kept for any old callers) */
export function calcTotalMulti(pets: Pet[], services: ServiceItem[]): number {
  return pets.reduce(
    (total, pet) =>
      total +
      services.reduce(
        (sum, s) => sum + (pet.type === 'dog' ? s.dogPrice : s.catPrice),
        0,
      ),
    0,
  );
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export function generateBookingCode(): string {
  return 'CNV-' + Math.random().toString(36).substring(2, 6).toUpperCase();
}
