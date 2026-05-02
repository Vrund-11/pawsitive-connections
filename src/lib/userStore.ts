import type { User, Pet, Address } from '@/types';

const CURRENT = 'canovet_current_user';
const ALL = 'canovet_users';

export function getCurrentUser(): User | null {
  try {
    return JSON.parse(localStorage.getItem(CURRENT) || 'null');
  } catch {
    return null;
  }
}

function persist(user: User) {
  localStorage.setItem(CURRENT, JSON.stringify(user));
  const all = JSON.parse(localStorage.getItem(ALL) || '{}');
  if (user.phone) all[user.phone] = user;
  localStorage.setItem(ALL, JSON.stringify(all));
}

export function addPet(pet: Pet): User | null {
  const u = getCurrentUser();
  if (!u) return null;
  const next = { ...u, pets: [...u.pets, pet] };
  persist(next);
  return next;
}

export function addAddress(addr: Address): User | null {
  const u = getCurrentUser();
  if (!u) return null;
  const next = { ...u, addresses: [...u.addresses, addr] };
  persist(next);
  return next;
}
