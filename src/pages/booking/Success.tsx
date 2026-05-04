import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Calendar, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import PartnerCard from '@/components/booking/PartnerCard';
import { getBooking } from '@/lib/bookingsStore';
import { useBookingDraft } from '@/context/BookingDraftProvider';
import { SLOTS, getServiceLabel } from '@/data/serviceVariants';

const Success = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = params.get('id');
  const { resetDraft } = useBookingDraft();
  const booking = id ? getBooking(id) : undefined;

  useEffect(() => {
    // Clear draft once the user lands on success
    resetDraft();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 text-center">
        <div>
          <p className="text-foreground font-semibold mb-3">Booking not found.</p>
          <Button onClick={() => navigate('/home')} className="rounded-full">Back to Home</Button>
        </div>
      </div>
    );
  }

  const slotLabel = `${format(new Date(booking.slot.date), 'EEE, d MMM yyyy')} • ${SLOTS.find(s => s.key === booking.slot.slot)?.label}`;

  return (
    <div className="min-h-screen bg-background px-4 py-10 pt-safe">
      <div className="max-w-md mx-auto text-center animate-fade-in-up">
        <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 animate-scale-in">
          <CheckCircle2 className="w-10 h-10 text-accent" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-1">Booking Confirmed! 🎉</h1>
        <p className="text-sm text-muted-foreground">Your fur baby is going to love this.</p>
        <p className="mt-3 inline-block text-xs font-mono bg-secondary text-foreground rounded-full px-3 py-1">
          {booking.code}
        </p>

        <div className="bg-card rounded-3xl border border-border p-5 text-left mt-6 space-y-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground font-medium">{slotLabel}</span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-primary mt-0.5" />
            <div>
              <span className="text-sm text-foreground font-medium">
                {booking.clinic?.name ?? booking.address?.label ?? 'Address'}
              </span>
              <p className="text-xs text-muted-foreground">
                {booking.clinic?.address ?? `${booking.address?.house ?? ''}${booking.address?.area ? ', ' + booking.address.area : ''}`}
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-3">
            <p className="text-xs text-muted-foreground mb-1">{getServiceLabel(booking.serviceKey)}</p>
            <p className="text-sm font-semibold text-foreground">{booking.variant.name}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {booking.pets.map(p => (
                <span key={p.id} className="text-xs bg-secondary rounded-full px-3 py-1 font-medium">
                  {p.type === 'dog' ? '🐕' : '🐈'} {p.name}
                </span>
              ))}
            </div>
          </div>
          <div className="border-t border-border pt-3 flex justify-between items-center">
            <span className="text-sm font-semibold text-foreground">Total</span>
            <span className="text-lg font-bold text-primary">₹{booking.total}</span>
          </div>
        </div>

        {booking.partner && (
          <div className="mt-5 text-left">
            <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium mb-2">Your Partner</p>
            <PartnerCard partner={booking.partner} />
          </div>
        )}

        <div className="space-y-3 mt-6">
          <Button onClick={() => navigate(`/bookings/${booking.id}`)} className="w-full rounded-full h-12 font-semibold shadow-lg shadow-primary/25">
            View Booking
          </Button>
          <Button variant="outline" onClick={() => navigate('/home')} className="w-full rounded-full h-12">
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Success;
