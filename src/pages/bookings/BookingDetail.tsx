import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import { ArrowLeft, Calendar, MapPin, Clock, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import PartnerCard from '@/components/booking/PartnerCard';
import RateAndReport from '@/components/bookings/RateAndReport';
import { getBooking } from '@/lib/bookingsStore';
import { SLOTS, getServiceLabel } from '@/data/serviceVariants';
import { useBookingDraft } from '@/context/BookingDraftProvider';
import type { Booking } from '@/types';

const statusColors: Record<string, string> = {
  upcoming: 'bg-primary/10 text-primary',
  'in-progress': 'bg-accent/10 text-accent',
  completed: 'bg-muted text-muted-foreground',
  cancelled: 'bg-destructive/10 text-destructive',
};

const BookingDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { resetDraft } = useBookingDraft();
  const [booking, setBooking] = useState<Booking | undefined>(undefined);

  useEffect(() => {
    if (id) setBooking(getBooking(id));
  }, [id]);

  if (!booking) {
    return (
      <AppShell>
        <div className="px-4 py-16 text-center">
          <p className="text-foreground font-medium mb-3">Booking not found.</p>
          <Button onClick={() => navigate('/bookings')} className="rounded-full">Back to Bookings</Button>
        </div>
      </AppShell>
    );
  }

  const slotLabel = SLOTS.find(s => s.key === booking.slot.slot)?.label ?? '';

  const rebook = () => {
    resetDraft({
      serviceKey: booking.serviceKey,
      partner: booking.partner ?? null,
      lockedPartner: !!booking.partner,
    });
    navigate(`/bookings/${booking.id}/rebook`);
  };

  return (
    <AppShell>
      <div className="px-4 py-6 max-w-2xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="flex items-center justify-between mb-2">
          <h1 className="text-xl font-bold text-foreground">{getServiceLabel(booking.serviceKey)}</h1>
          <span className={cn('text-[10px] font-medium px-2.5 py-1 rounded-full capitalize', statusColors[booking.status])}>
            {booking.status}
          </span>
        </div>
        <p className="text-xs font-mono text-muted-foreground mb-6">{booking.code}</p>

        <div className="bg-card rounded-3xl border border-border p-4 space-y-3 mb-5">
          <p className="text-sm font-semibold text-foreground">{booking.variant.name}</p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="w-3.5 h-3.5" />
            <span>{format(new Date(booking.slot.date), 'EEE, d MMM yyyy')}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            <span>{slotLabel}</span>
          </div>
          <div className="flex items-start gap-2 text-xs text-muted-foreground">
            <MapPin className="w-3.5 h-3.5 mt-0.5" />
            <span>{booking.clinic?.address ?? `${booking.address?.house ?? ''}, ${booking.address?.area ?? ''}, ${booking.address?.city ?? ''}`}</span>
          </div>
          <div className="border-t border-border pt-3 flex flex-wrap gap-2">
            {booking.pets.map(p => (
              <span key={p.id} className="text-xs bg-secondary rounded-full px-3 py-1 font-medium">
                {p.type === 'dog' ? '🐕' : '🐈'} {p.name}
              </span>
            ))}
          </div>
          <div className="border-t border-border pt-3 flex justify-between items-center">
            <span className="text-sm font-semibold text-foreground">Total ({booking.paymentMethod === 'cod' ? 'COD' : 'Online'})</span>
            <span className="text-lg font-bold text-primary">₹{booking.total}</span>
          </div>
        </div>

        {booking.partner && (
          <div className="mb-5">
            <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium mb-2">Partner</p>
            <PartnerCard partner={booking.partner} />
          </div>
        )}

        {booking.status === 'completed' && (
          <RateAndReport booking={booking} onUpdated={() => setBooking(getBooking(booking.id))} />
        )}

        {(booking.status === 'completed' || booking.status === 'cancelled') && (
          <Button onClick={rebook} className="w-full rounded-full h-12 font-semibold mt-5 shadow-lg shadow-primary/25">
            <RefreshCw className="w-4 h-4 mr-2" />
            {booking.partner ? `Book again with ${booking.partner.name.split(' ')[0]}` : 'Book again'}
          </Button>
        )}
      </div>
    </AppShell>
  );
};

export default BookingDetail;
