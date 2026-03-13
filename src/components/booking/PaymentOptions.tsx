import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CreditCard, Banknote } from 'lucide-react';
import type { Pet, ServiceItem } from '@/types';
import { calcTotal } from '@/types';

interface PaymentOptionsProps {
  selectedPets: Pet[];
  selectedServices: ServiceItem[];
  paymentMethod: 'online' | 'offline' | null;
  onSelectPayment: (method: 'online' | 'offline') => void;
  onConfirm: () => void;
  onBack: () => void;
}

const PaymentOptions = ({ selectedPets, selectedServices, paymentMethod, onSelectPayment, onConfirm, onBack }: PaymentOptionsProps) => {
  const total = calcTotal(selectedPets, selectedServices);

  return (
    <div className="px-4 py-6 animate-fade-in-up">
      <h2 className="text-xl font-bold text-foreground mb-1">Payment</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Almost done! Choose how you'd like to pay 💳
      </p>

      {/* Bill Summary */}
      <div className="bg-card rounded-3xl border border-border p-4 mb-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">Bill Summary</h3>
        {selectedPets.map(pet => (
          <div key={pet.id} className="mb-2">
            <p className="text-xs font-medium text-muted-foreground mb-1">
              {pet.type === 'dog' ? '🐕' : '🐈'} {pet.name}
            </p>
            {selectedServices.map(service => (
              <div key={service.id} className="flex justify-between text-xs text-foreground pl-5 py-0.5">
                <span>{service.name}</span>
                <span>₹{pet.type === 'dog' ? service.dogPrice : service.catPrice}</span>
              </div>
            ))}
          </div>
        ))}
        <div className="border-t border-border mt-3 pt-3 flex justify-between">
          <span className="text-sm font-bold text-foreground">Total</span>
          <span className="text-lg font-bold text-primary">₹{total}</span>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="space-y-3 mb-6">
        <button
          onClick={() => onSelectPayment('online')}
          className={cn(
            'w-full flex items-center gap-4 p-4 rounded-3xl border-2 transition-all active:scale-[0.98]',
            paymentMethod === 'online' ? 'border-primary bg-secondary shadow-md' : 'border-border bg-card'
          )}
        >
          <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-primary" />
          </div>
          <div className="text-left">
            <h3 className="text-sm font-semibold text-foreground">Pay Online</h3>
            <p className="text-xs text-muted-foreground">UPI, Credit/Debit Card, Net Banking</p>
          </div>
        </button>

        <button
          onClick={() => onSelectPayment('offline')}
          className={cn(
            'w-full flex items-center gap-4 p-4 rounded-3xl border-2 transition-all active:scale-[0.98]',
            paymentMethod === 'offline' ? 'border-primary bg-secondary shadow-md' : 'border-border bg-card'
          )}
        >
          <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center">
            <Banknote className="w-5 h-5 text-primary" />
          </div>
          <div className="text-left">
            <h3 className="text-sm font-semibold text-foreground">Pay After Service</h3>
            <p className="text-xs text-muted-foreground">Cash or UPI after service completion</p>
          </div>
        </button>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1 rounded-full h-12">Back</Button>
        <Button onClick={onConfirm} disabled={!paymentMethod} className="flex-1 rounded-full h-12 font-semibold shadow-lg shadow-primary/25">
          {paymentMethod === 'online' ? `Pay ₹${total}` : 'Confirm Booking'}
        </Button>
      </div>
    </div>
  );
};

export default PaymentOptions;
