import AppShell from '@/components/layout/AppShell';
import { cn } from '@/lib/utils';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { sampleBookings } from '@/data/mockData';

const statusColors: Record<string, string> = {
  upcoming: 'bg-primary/10 text-primary',
  'in-progress': 'bg-accent/10 text-accent',
  completed: 'bg-muted text-muted-foreground',
  cancelled: 'bg-destructive/10 text-destructive',
};

const Bookings = () => {
  return (
    <AppShell>
      <div className="px-4 py-6 max-w-3xl mx-auto">
        <h1 className="text-xl font-bold text-foreground mb-1 lg:text-2xl">My Bookings</h1>
        <p className="text-sm text-muted-foreground mb-6">Track your pet care appointments 📋</p>

        <div className="space-y-4 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
          {sampleBookings.map((booking, i) => (
            <div
              key={booking.id}
              className="bg-card rounded-3xl border border-border p-4 animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{booking.serviceType === 'grooming' ? '✂️' : '🩺'}</span>
                  <h3 className="font-semibold text-foreground text-sm capitalize">{booking.serviceType.replace('-', ' ')}</h3>
                </div>
                <span className={cn('text-[10px] font-medium px-2.5 py-1 rounded-full capitalize', statusColors[booking.status])}>
                  {booking.status}
                </span>
              </div>

              <div className="space-y-1.5 mb-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  <span>{booking.date}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>{booking.time}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span>{booking.address.area}, {booking.address.city}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div className="flex gap-1.5">
                  {booking.pets.map(pet => (
                    <span key={pet.id} className="text-xs bg-secondary rounded-full px-2 py-0.5">
                      {pet.type === 'dog' ? '🐕' : '🐈'} {pet.name}
                    </span>
                  ))}
                </div>
                <span className="text-sm font-bold text-primary">₹{booking.total}</span>
              </div>
            </div>
          ))}
        </div>

        {sampleBookings.length === 0 && (
          <div className="text-center py-16">
            <span className="text-5xl block mb-4">📭</span>
            <p className="text-foreground font-medium">No bookings yet</p>
            <p className="text-sm text-muted-foreground mt-1">Book a service for your fur baby!</p>
          </div>
        )}
      </div>
    </AppShell>
  );
};

export default Bookings;
