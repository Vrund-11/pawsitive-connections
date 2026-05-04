import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import PartnerCard from '@/components/booking/PartnerCard';
import { useBookingDraft } from '@/context/BookingDraftProvider';
import { pickPartnerFor } from '@/data/partners';
import { saveBooking } from '@/lib/bookingsStore';
import { calcTotal, generateBookingCode, generateId, type Booking, type Partner, type ServiceKey } from '@/types';

const isAssignableService = (s: string | undefined): s is 'grooming' | 'vet-on-call' =>
  s === 'grooming' || s === 'vet-on-call';

const Assigning = () => {
  const { service } = useParams<{ service: string }>();
  const navigate = useNavigate();
  const { draft } = useBookingDraft();
  const [partner, setPartner] = useState<Partner | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  const serviceKey: ServiceKey = isAssignableService(service) ? service : 'grooming';

  useEffect(() => {
    if (!draft.variant || !draft.slot || !draft.paymentMethod) {
      navigate('/home', { replace: true });
      return;
    }
    if (!isAssignableService(service)) {
      navigate('/home', { replace: true });
      return;
    }
    const t = setTimeout(() => {
      const p = pickPartnerFor(serviceKey);
      setPartner(p);
      const booking: Booking = {
        id: generateId(),
        code: generateBookingCode(),
        serviceKey,
        pets: draft.pets,
        variant: draft.variant!,
        slot: draft.slot!,
        address: draft.address ?? undefined,
        partner: p,
        paymentMethod: draft.paymentMethod!,
        total: calcTotal(draft.pets, draft.variant),
        status: 'upcoming',
        createdAt: new Date().toISOString(),
      };
      saveBooking(booking);
      setSavedId(booking.id);
    }, 5000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (partner && savedId) {
      const t = setTimeout(() => navigate(`/book/success?id=${savedId}`, { replace: true }), 1800);
      return () => clearTimeout(t);
    }
  }, [partner, savedId, navigate]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 text-center pt-safe">
      {!partner ? (
        <>
          <div className="relative w-48 h-48 mb-8">
            <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-radar-pulse" />
            <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-radar-pulse" style={{ animationDelay: '0.6s' }} />
            <div className="absolute inset-0 rounded-full border-2 border-primary/10 animate-radar-pulse" style={{ animationDelay: '1.2s' }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center animate-pulse-soft">
                <span className="text-4xl">🐾</span>
              </div>
            </div>
          </div>
          <h2 className="text-xl font-bold text-foreground mb-1">Finding your partner…</h2>
          <p className="text-sm text-muted-foreground max-w-xs">
            Matching the perfect expert for your fur baby. Hang tight 💛
          </p>
        </>
      ) : (
        <div className="w-full max-w-sm animate-scale-in">
          <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium mb-2">Partner Assigned 🎉</p>
          <PartnerCard partner={partner} />
          <Button
            onClick={() => savedId && navigate(`/book/success?id=${savedId}`, { replace: true })}
            className="w-full rounded-full h-12 font-semibold mt-4 shadow-lg shadow-primary/25"
          >
            Continue
          </Button>
        </div>
      )}
    </div>
  );
};

export default Assigning;
