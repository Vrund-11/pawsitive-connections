import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Wallet, CreditCard, Check } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useBookingDraft } from '@/context/BookingDraftProvider';
import { calcTotal, generateBookingCode, generateId, type PaymentMethod, type ServiceKey, type Booking } from '@/types';
import { SLOTS, getServiceLabel } from '@/data/serviceVariants';
import { saveBooking } from '@/lib/bookingsStore';

const isServiceKey = (s: string | undefined): s is ServiceKey =>
  s === 'grooming' || s === 'vet-on-call' || s === 'at-clinic';

interface MethodOption {
  key: PaymentMethod;
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
}

const METHOD_DEFS: Record<PaymentMethod, MethodOption> = {
  online: { key: 'online', label: 'Pay Online', hint: 'UPI, cards, wallets', icon: CreditCard },
  cod:    { key: 'cod', label: 'Cash on Service', hint: 'Pay after the service', icon: Wallet },
};

function methodsFor(service: ServiceKey): PaymentMethod[] {
  if (service === 'grooming') return ['cod', 'online'];
  if (service === 'vet-on-call') return ['online'];
  return ['cod']; // at-clinic
}

const Payment = () => {
  const { service } = useParams<{ service: string }>();
  const navigate = useNavigate();
  const { draft, setDraft } = useBookingDraft();
  const serviceKey: ServiceKey = isServiceKey(service) ? service : 'grooming';

  const methods = methodsFor(serviceKey);

  // Auto-pick if only one method available
  if (methods.length === 1 && draft.paymentMethod !== methods[0]) {
    setDraft({ paymentMethod: methods[0] });
  }

  const total = calcTotal(draft.pets, draft.variant);
  const slotLabel = draft.slot
    ? `${format(new Date(draft.slot.date), 'EEE, d MMM')} • ${SLOTS.find(s => s.key === draft.slot!.slot)?.label}`
    : '';

  const confirm = () => {
    if (!draft.variant || !draft.slot || !draft.paymentMethod) return;
    if (serviceKey === 'at-clinic') {
      // Save booking immediately with chosen clinic, no partner assignment
      const booking: Booking = {
        id: generateId(),
        code: generateBookingCode(),
        serviceKey,
        pets: draft.pets,
        variant: draft.variant,
        slot: draft.slot,
        clinic: draft.clinic ?? undefined,
        paymentMethod: draft.paymentMethod,
        total,
        status: 'upcoming',
        createdAt: new Date().toISOString(),
      };
      saveBooking(booking);
      navigate(`/book/success?id=${booking.id}`, { replace: true });
      return;
    }
    if (draft.lockedPartner && draft.partner) {
      // Skip assigning, save with locked partner
      const booking: Booking = {
        id: generateId(),
        code: generateBookingCode(),
        serviceKey,
        pets: draft.pets,
        variant: draft.variant,
        slot: draft.slot,
        address: draft.address ?? undefined,
        partner: draft.partner,
        paymentMethod: draft.paymentMethod,
        total,
        status: 'upcoming',
        createdAt: new Date().toISOString(),
      };
      saveBooking(booking);
      navigate(`/book/success?id=${booking.id}`, { replace: true });
      return;
    }
    // Grooming / vet-on-call → assigning
    navigate(`/book/${serviceKey}/assigning`);
  };

  return (
    <div className="min-h-screen bg-background pb-28">
      <header className="sticky top-0 z-40 bg-card/90 backdrop-blur-lg border-b border-border pt-safe">
        <div className="max-w-lg mx-auto flex items-center gap-3 px-4 h-14">
          <button onClick={() => navigate(-1)} aria-label="Back">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-base font-semibold text-foreground">Payment</h1>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-5">
        {/* Order summary */}
        <div className="bg-card rounded-3xl border border-border p-4">
          <h2 className="text-sm font-bold text-foreground mb-3">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <Row label="Service" value={`${getServiceLabel(serviceKey)} – ${draft.variant?.name ?? ''}`} />
            <Row label="Pets" value={draft.pets.map(p => p.name).join(', ')} />
            <Row label="When" value={slotLabel} />
            <Row label={serviceKey === 'at-clinic' ? 'Clinic' : 'Address'} value={
              serviceKey === 'at-clinic'
                ? draft.clinic?.name ?? '-'
                : `${draft.address?.label ?? ''} · ${draft.address?.area ?? ''}`
            } />
          </div>
          <div className="border-t border-border mt-3 pt-3 flex justify-between items-center">
            <span className="text-sm font-semibold text-foreground">Total</span>
            <span className="text-xl font-bold text-primary">₹{total}</span>
          </div>
        </div>

        {/* Payment methods */}
        <div>
          <h2 className="text-sm font-bold text-foreground mb-3">Payment Method</h2>
          <div className="space-y-2">
            {methods.map(key => {
              const m = METHOD_DEFS[key];
              const Icon = m.icon;
              const sel = draft.paymentMethod === key;
              return (
                <button
                  key={key}
                  onClick={() => setDraft({ paymentMethod: key })}
                  className={cn(
                    'w-full flex items-center gap-3 p-4 rounded-2xl border-2 transition-all text-left',
                    sel ? 'border-primary bg-secondary' : 'border-border bg-card',
                  )}
                >
                  <div className="w-11 h-11 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-foreground">{m.label}</p>
                    <p className="text-xs text-muted-foreground">{m.hint}</p>
                  </div>
                  <div className={cn(
                    'w-5 h-5 rounded-full flex items-center justify-center',
                    sel ? 'bg-primary' : 'bg-muted',
                  )}>
                    {sel && <Check className="w-3 h-3 text-primary-foreground" />}
                  </div>
                </button>
              );
            })}
          </div>
          {methods.length === 1 && (
            <p className="text-[11px] text-muted-foreground mt-2">
              {serviceKey === 'vet-on-call' && 'Vet on Call requires online payment to confirm the visit.'}
              {serviceKey === 'at-clinic' && 'Payment is collected at the clinic.'}
            </p>
          )}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-lg border-t border-border pb-safe">
        <div className="max-w-lg mx-auto px-4 py-3">
          <Button
            onClick={confirm}
            disabled={!draft.paymentMethod}
            className="w-full rounded-full h-12 font-semibold shadow-lg shadow-primary/25"
          >
            Confirm Booking · ₹{total}
          </Button>
        </div>
      </div>
    </div>
  );
};

const Row = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-start justify-between gap-3">
    <span className="text-xs text-muted-foreground">{label}</span>
    <span className="text-xs font-medium text-foreground text-right">{value || '-'}</span>
  </div>
);

export default Payment;
