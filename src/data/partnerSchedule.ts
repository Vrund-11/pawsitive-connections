import { addDays, format, startOfDay, isBefore } from 'date-fns';
import type { Slot, SlotKey } from '@/types';
import { SLOTS } from './serviceVariants';

const today = () => startOfDay(new Date());
const fmt = (d: Date) => format(d, 'yyyy-MM-dd');

/**
 * Hardcoded "busy" calendar per partner — relative to today so it always feels live.
 * Combined with real bookings to determine real availability.
 */
function buildBusy(): Record<string, Slot[]> {
  const t = today();
  return {
    p1: [
      { date: fmt(t), slot: '10-12' },
      { date: fmt(t), slot: '12-2' },
      { date: fmt(addDays(t, 1)), slot: '2-4' },
      { date: fmt(addDays(t, 1)), slot: '4-6' },
      { date: fmt(addDays(t, 2)), slot: '10-12' },
      { date: fmt(addDays(t, 3)), slot: '12-2' },
      { date: fmt(addDays(t, 3)), slot: '2-4' },
    ],
    p2: [
      { date: fmt(t), slot: '4-6' },
      { date: fmt(addDays(t, 1)), slot: '10-12' },
      { date: fmt(addDays(t, 2)), slot: '12-2' },
      { date: fmt(addDays(t, 4)), slot: '10-12' },
    ],
    p3: [
      { date: fmt(addDays(t, 1)), slot: '10-12' },
      { date: fmt(addDays(t, 2)), slot: '4-6' },
      { date: fmt(addDays(t, 5)), slot: '2-4' },
    ],
    p4: [
      { date: fmt(t), slot: '2-4' },
      { date: fmt(addDays(t, 2)), slot: '10-12' },
      { date: fmt(addDays(t, 2)), slot: '12-2' },
      { date: fmt(addDays(t, 6)), slot: '4-6' },
    ],
  };
}

const partnerBusy = buildBusy();

/** Combine hardcoded busy + persisted bookings for that partner. */
function getBusyFor(partnerId: string): Set<string> {
  const set = new Set<string>();
  (partnerBusy[partnerId] ?? []).forEach(s => set.add(`${s.date}|${s.slot}`));
  try {
    const all = JSON.parse(localStorage.getItem('canovet_bookings') || '[]') as Array<{
      partner?: { id: string }; slot: Slot; status: string;
    }>;
    all.forEach(b => {
      if (b.partner?.id === partnerId && (b.status === 'upcoming' || b.status === 'in-progress')) {
        set.add(`${b.slot.date}|${b.slot.slot}`);
      }
    });
  } catch {}
  return set;
}

export function isSlotAvailable(partnerId: string, slot: Slot): boolean {
  return !getBusyFor(partnerId).has(`${slot.date}|${slot.slot}`);
}

export function isSlotInPast(slot: Slot): boolean {
  const d = new Date(slot.date);
  const now = new Date();
  if (isBefore(d, today())) return true;
  if (fmt(d) !== fmt(today())) return false;
  const start = SLOTS.find(s => s.key === slot.slot)?.startHour ?? 24;
  return now.getHours() >= start;
}

/** Next N available (date, slot) pairs for a partner within the next 14 days. */
export function getNextAvailableSlots(partnerId: string, count = 4): Slot[] {
  const busy = getBusyFor(partnerId);
  const out: Slot[] = [];
  const t = today();
  for (let i = 0; i < 14 && out.length < count; i++) {
    const d = addDays(t, i);
    const date = fmt(d);
    for (const s of SLOTS) {
      const slot: Slot = { date, slot: s.key as SlotKey };
      if (busy.has(`${date}|${s.key}`)) continue;
      if (isSlotInPast(slot)) continue;
      out.push(slot);
      if (out.length >= count) break;
    }
  }
  return out;
}

/** Are ALL 4 slots on a given date busy for this partner? */
export function isDateFullyBooked(partnerId: string, date: string): boolean {
  const busy = getBusyFor(partnerId);
  return SLOTS.every(s => busy.has(`${date}|${s.key}`));
}
