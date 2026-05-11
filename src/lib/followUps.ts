import { differenceInDays } from 'date-fns';
import type { Booking, ServiceKey } from '@/types';

export type FollowUpKind = 'vaccination' | 'results' | 'checkup';

export interface FollowUp {
  id: string;
  kind: FollowUpKind;
  title: string;
  body: string;
  bookingId: string;
  serviceKey: ServiceKey;
  // Variant id to pre-fill if user acts on the reminder
  suggestedVariantId?: string;
  ctaLabel: string;
  emoji: string;
  createdAt: string;
}

/**
 * Derive contextual follow-ups (Zomato-style "your results are in" / vaccination due
 * reminders) from past bookings. Pure computation — no side effects.
 */
export function deriveFollowUps(bookings: Booking[]): FollowUp[] {
  const out: FollowUp[] = [];
  const now = new Date();

  bookings.forEach(b => {
    if (b.status !== 'completed') return;
    const slotDate = new Date(b.slot.date);
    const days = differenceInDays(now, slotDate);
    const petNames = b.pets.map(p => p.name).join(' & ');

    // Blood test results — "uploaded" 2-7 days after the visit
    if (b.variant.id === 'c-blood' && days >= 2 && days <= 14) {
      out.push({
        id: `fu-results-${b.id}`,
        kind: 'results',
        title: `Blood test results for ${petNames} are ready`,
        body: `Sent to your WhatsApp (+91 ${maskPhone()}). Tap to view in clinic notes.`,
        bookingId: b.id,
        serviceKey: b.serviceKey,
        ctaLabel: 'View report',
        emoji: '📄',
        createdAt: new Date(slotDate.getTime() + 3 * 86400000).toISOString(),
      });
    }

    // Vaccination booster reminder — 25+ days after a vaccination visit
    if (b.variant.id === 'v-vacc' && days >= 25) {
      out.push({
        id: `fu-vacc-${b.id}`,
        kind: 'vaccination',
        title: `${petNames}'s next vaccination is due`,
        body: `It's been ${days} days since the last shot. Book a booster with the same vet.`,
        bookingId: b.id,
        serviceKey: b.serviceKey,
        suggestedVariantId: 'v-vacc',
        ctaLabel: 'Book booster',
        emoji: '💉',
        createdAt: now.toISOString(),
      });
    }

    // Generic at-clinic follow-up — 25+ days after a clinic consult
    if (b.variant.id === 'c-consult' && days >= 25 && days <= 60) {
      out.push({
        id: `fu-checkup-${b.id}`,
        kind: 'checkup',
        title: `Time for ${petNames}'s monthly checkup`,
        body: `Routine wellness visit recommended every 30 days.`,
        bookingId: b.id,
        serviceKey: b.serviceKey,
        suggestedVariantId: 'c-consult',
        ctaLabel: 'Book checkup',
        emoji: '🩺',
        createdAt: now.toISOString(),
      });
    }
  });

  return out;
}

function maskPhone() {
  return '98****3210';
}
