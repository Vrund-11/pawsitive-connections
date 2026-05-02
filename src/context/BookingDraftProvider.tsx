import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { BookingDraft, ServiceKey } from '@/types';

const STORAGE_KEY = 'canovet_draft';

const emptyDraft: BookingDraft = {
  serviceKey: null,
  pets: [],
  variant: null,
  slot: null,
  address: null,
  clinic: null,
  paymentMethod: null,
  partner: null,
  lockedPartner: false,
};

interface DraftContextValue {
  draft: BookingDraft;
  setDraft: (patch: Partial<BookingDraft>) => void;
  resetDraft: (next?: Partial<BookingDraft>) => void;
}

const DraftContext = createContext<DraftContextValue | null>(null);

export function BookingDraftProvider({ children }: { children: ReactNode }) {
  const [draft, setDraftState] = useState<BookingDraft>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return { ...emptyDraft, ...JSON.parse(raw) };
    } catch {}
    return emptyDraft;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {}
  }, [draft]);

  const setDraft = useCallback((patch: Partial<BookingDraft>) => {
    setDraftState(prev => ({ ...prev, ...patch }));
  }, []);

  const resetDraft = useCallback((next?: Partial<BookingDraft>) => {
    setDraftState({ ...emptyDraft, ...(next ?? {}) });
  }, []);

  const value = useMemo(() => ({ draft, setDraft, resetDraft }), [draft, setDraft, resetDraft]);
  return <DraftContext.Provider value={value}>{children}</DraftContext.Provider>;
}

export function useBookingDraft() {
  const ctx = useContext(DraftContext);
  if (!ctx) throw new Error('useBookingDraft must be used within BookingDraftProvider');
  return ctx;
}

export function startDraft(serviceKey: ServiceKey): BookingDraft {
  return { ...emptyDraft, serviceKey };
}
