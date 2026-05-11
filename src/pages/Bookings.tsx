import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import { cn } from '@/lib/utils';
import { Calendar, MapPin, Clock, RefreshCw, Bell } from 'lucide-react';
import { format } from 'date-fns';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { loadBookings } from '@/lib/bookingsStore';
import { deriveFollowUps, type FollowUp } from '@/lib/followUps';
import { SLOTS, getServiceLabel } from '@/data/serviceVariants';
import { useBookingDraft } from '@/context/BookingDraftProvider';
import type { Booking } from '@/types';
import { Button } from '@/components/ui/button';

const statusColors: Record<string, string> = {
  upcoming: 'bg-primary/10 text-primary',
  'in-progress': 'bg-accent/10 text-accent',
  completed: 'bg-muted text-muted-foreground',
  cancelled: 'bg-destructive/10 text-destructive',
};

const Bookings = () => {
  const navigate = useNavigate();
  const { resetDraft } = useBookingDraft();
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => { setBookings(loadBookings()); }, []);

  const { upcoming, past } = useMemo(() => {
    const u: Booking[] = [];
    const p: Booking[] = [];
    bookings.forEach(b => {
      if (b.status === 'upcoming' || b.status === 'in-progress') u.push(b);
      else p.push(b);
    });
    return { upcoming: u, past: p };
  }, [bookings]);

  const followUps = useMemo<FollowUp[]>(() => deriveFollowUps(bookings), [bookings]);

  const rebook = (b: Booking) => {
    if (!b.partner) {
      navigate(`/book/${b.serviceKey}`);
      return;
    }
    resetDraft({
      serviceKey: b.serviceKey,
      partner: b.partner,
      lockedPartner: true,
    });
    navigate(`/bookings/${b.id}/rebook`);
  };

  const actOnFollowUp = (f: FollowUp) => {
    if (f.kind === 'results') {
      navigate(`/bookings/${f.bookingId}`);
      return;
    }
    // Vaccination/checkup → kick a fresh booking under the same service
    resetDraft({ serviceKey: f.serviceKey });
    navigate(`/book/${f.serviceKey}`);
  };

  const renderCard = (b: Booking, i: number, showRebook: boolean) => {
    const slotLabel = SLOTS.find(s => s.key === b.slot.slot)?.label ?? '';
    return (
      <div
        key={b.id}
        className="bg-card rounded-3xl border border-border p-4 animate-fade-in-up"
        style={{ animationDelay: `${i * 80}ms` }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">{b.serviceKey === 'grooming' ? '✂️' : b.serviceKey === 'vet-on-call' ? '🩺' : '🏥'}</span>
            <h3 className="font-semibold text-foreground text-sm">{getServiceLabel(b.serviceKey)} · {b.variant.name}</h3>
          </div>
          <span className={cn('text-[10px] font-medium px-2.5 py-1 rounded-full capitalize', statusColors[b.status])}>
            {b.status}
          </span>
        </div>

        <div className="space-y-1.5 mb-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="w-3 h-3" />
            <span>{format(new Date(b.slot.date), 'EEE, d MMM yyyy')}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{slotLabel}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3" />
            <span>{b.clinic?.name ?? `${b.address?.area ?? ''}, ${b.address?.city ?? ''}`}</span>
          </div>
        </div>

        {b.partner && (
          <div className="flex items-center gap-2 bg-secondary/60 rounded-2xl px-3 py-2 mb-3">
            <span className="text-xl">{b.partner.photo}</span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-foreground truncate">{b.partner.name}</p>
              <p className="text-[10px] text-muted-foreground">⭐ {b.partner.rating} · {b.partner.jobsDone} jobs</p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex gap-1.5 flex-wrap">
            {b.pets.map(pet => (
              <span key={pet.id} className="text-xs bg-muted rounded-full px-2 py-0.5">
                {pet.type === 'dog' ? '🐕' : '🐈'} {pet.name}
              </span>
            ))}
          </div>
          <span className="text-sm font-bold text-primary">₹{b.total}</span>
        </div>

        <div className="flex gap-2 mt-3">
          <Button variant="outline" size="sm" onClick={() => navigate(`/bookings/${b.id}`)} className="flex-1 rounded-full text-xs">
            View Details
          </Button>
          {showRebook && (
            <Button size="sm" onClick={() => rebook(b)} className="flex-1 rounded-full text-xs">
              <RefreshCw className="w-3 h-3 mr-1" />
              {b.partner ? `Book again with ${b.partner.name.split(' ')[0]}` : 'Book again'}
            </Button>
          )}
        </div>
      </div>
    );
  };

  return (
    <AppShell>
      <div className="px-4 py-6 max-w-3xl mx-auto">
        <h1 className="text-xl font-bold text-foreground mb-1 lg:text-2xl">My Bookings</h1>
        <p className="text-sm text-muted-foreground mb-5">Track your pet care appointments 📋</p>

        <Tabs defaultValue={followUps.length > 0 ? 'followups' : 'upcoming'}>
          <TabsList className="grid grid-cols-3 mb-4 rounded-full bg-muted">
            <TabsTrigger value="upcoming" className="rounded-full text-xs">Upcoming ({upcoming.length})</TabsTrigger>
            <TabsTrigger value="past" className="rounded-full text-xs">Past ({past.length})</TabsTrigger>
            <TabsTrigger value="followups" className="rounded-full text-xs">
              <Bell className="w-3 h-3 mr-1" />
              For you ({followUps.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            {upcoming.length === 0 ? (
              <Empty text="No upcoming bookings yet." />
            ) : (
              <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
                {upcoming.map((b, i) => renderCard(b, i, false))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="past">
            {past.length === 0 ? (
              <Empty text="No past bookings yet." />
            ) : (
              <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
                {past.map((b, i) => renderCard(b, i, true))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="followups">
            {followUps.length === 0 ? (
              <Empty text="No reminders right now. We'll nudge you when something needs attention." />
            ) : (
              <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
                {followUps.map((f, i) => (
                  <div
                    key={f.id}
                    className="bg-card rounded-3xl border border-border p-4 animate-fade-in-up"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-2xl bg-secondary flex items-center justify-center text-xl flex-shrink-0">
                        {f.emoji}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-foreground">{f.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{f.body}</p>
                      </div>
                    </div>
                    <Button size="sm" onClick={() => actOnFollowUp(f)} className="w-full rounded-full text-xs">
                      {f.ctaLabel}
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
};

const Empty = ({ text }: { text: string }) => (
  <div className="text-center py-12">
    <span className="text-5xl block mb-4">📭</span>
    <p className="text-foreground font-medium">{text}</p>
    <p className="text-sm text-muted-foreground mt-1">Book a service for your fur baby!</p>
  </div>
);

export default Bookings;
