import type { Booking, Complaint, RatingFeedback } from '@/types';

const KEY = 'canovet_bookings';
const COMPLAINTS_KEY = 'canovet_complaints';

export function loadBookings(): Booking[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]') as Booking[];
  } catch {
    return [];
  }
}

export function saveBooking(b: Booking) {
  const all = loadBookings();
  all.unshift(b);
  localStorage.setItem(KEY, JSON.stringify(all));
}

export function getBooking(id: string): Booking | undefined {
  return loadBookings().find(b => b.id === id);
}

export function updateBooking(id: string, patch: Partial<Booking>) {
  const all = loadBookings();
  const idx = all.findIndex(b => b.id === id);
  if (idx >= 0) {
    all[idx] = { ...all[idx], ...patch };
    localStorage.setItem(KEY, JSON.stringify(all));
  }
}

export function rateBooking(id: string, rating: RatingFeedback) {
  updateBooking(id, { rating });
}

export function reportComplaint(c: Complaint) {
  updateBooking(c.bookingId, { complaint: c });
  const all = JSON.parse(localStorage.getItem(COMPLAINTS_KEY) || '[]') as Complaint[];
  all.unshift(c);
  localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(all));
}
