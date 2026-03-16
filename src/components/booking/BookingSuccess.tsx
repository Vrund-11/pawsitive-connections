import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Calendar, MapPin } from 'lucide-react';
import type { Pet, ServiceItem, Address } from '@/types';
import { calcTotal } from '@/types';
import { format } from 'date-fns';

interface BookingSuccessProps {
  pets: Pet[];
  services: ServiceItem[];
  address: Address;
  selectedDate?: Date | null;
  selectedTime?: string | null;
}

const BookingSuccess = ({ pets, services, address, selectedDate, selectedTime }: BookingSuccessProps) => {
  const navigate = useNavigate();
  const total = calcTotal(pets, services);

  const dateLabel = selectedDate ? format(selectedDate, 'PPP') : 'Today';
  const timeLabel = selectedTime || 'As soon as possible';

  return (
    <div className="px-4 py-8 text-center animate-fade-in-up">
      <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 animate-scale-in">
        <CheckCircle2 className="w-10 h-10 text-accent" />
      </div>

      <h2 className="text-2xl font-bold text-foreground mb-1">Booking Confirmed! 🎉</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Your fur baby is going to love this!
      </p>

      <div className="bg-card rounded-3xl border border-border p-5 text-left mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-4 h-4 text-primary" />
          <span className="text-sm text-foreground font-medium">{dateLabel} • {timeLabel}</span>
        </div>

        <div className="flex items-start gap-2 mb-4">
          <MapPin className="w-4 h-4 text-primary mt-0.5" />
          <div>
            <span className="text-sm text-foreground font-medium">{address.label}</span>
            <p className="text-xs text-muted-foreground">{address.house}{address.area ? `, ${address.area}` : ''}</p>
          </div>
        </div>

        <div className="border-t border-border pt-3">
          <p className="text-xs text-muted-foreground mb-2">Services for:</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {pets.map(pet => (
              <span key={pet.id} className="text-xs bg-secondary rounded-full px-3 py-1 font-medium">
                {pet.type === 'dog' ? '🐕' : '🐈'} {pet.name}
              </span>
            ))}
          </div>
          {services.map(service => (
            <p key={service.id} className="text-xs text-foreground py-0.5">• {service.name}</p>
          ))}
        </div>

        <div className="border-t border-border mt-3 pt-3 flex justify-between items-center">
          <span className="text-sm font-bold text-foreground">Total</span>
          <span className="text-lg font-bold text-primary">₹{total}</span>
        </div>
      </div>

      <p className="text-sm text-foreground font-medium mb-1">Partner Assigned</p>
      <p className="text-xs text-muted-foreground mb-6">
        🧑‍⚕️ Raj Grooming Studio is on the way!
      </p>

      <div className="space-y-3">
        <Button onClick={() => navigate('/bookings')} className="w-full rounded-full h-12 font-semibold shadow-lg shadow-primary/25">
          View My Bookings
        </Button>
        <Button variant="outline" onClick={() => navigate('/')} className="w-full rounded-full h-12">
          Back to Home
        </Button>
      </div>
    </div>
  );
};

export default BookingSuccess;
