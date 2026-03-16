import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check, Scissors, Stethoscope, Hospital, Scan, Droplets, Activity, Syringe, Pill, ShieldPlus, Bath, Hand, Ear, Smile, Sparkles } from 'lucide-react';
import type { ServiceItem, Pet } from '@/types';
import { calcTotal } from '@/types';

const serviceIconMap: Record<string, React.ReactNode> = {
  bath: <Bath className="w-5 h-5 text-primary" />,
  scissors: <Scissors className="w-5 h-5 text-primary" />,
  hand: <Hand className="w-5 h-5 text-primary" />,
  ear: <Ear className="w-5 h-5 text-primary" />,
  smile: <Smile className="w-5 h-5 text-primary" />,
  sparkles: <Sparkles className="w-5 h-5 text-primary" />,
  stethoscope: <Stethoscope className="w-5 h-5 text-primary" />,
  syringe: <Syringe className="w-5 h-5 text-primary" />,
  pill: <Pill className="w-5 h-5 text-primary" />,
  'shield-plus': <ShieldPlus className="w-5 h-5 text-primary" />,
  hospital: <Hospital className="w-5 h-5 text-primary" />,
  scan: <Scan className="w-5 h-5 text-primary" />,
  droplets: <Droplets className="w-5 h-5 text-primary" />,
  activity: <Activity className="w-5 h-5 text-primary" />,
};

interface ServicePickerProps {
  services: ServiceItem[];
  selectedServices: ServiceItem[];
  selectedPets: Pet[];
  onSelect: (services: ServiceItem[]) => void;
  onNext: () => void;
  onBack: () => void;
}

const ServicePicker = ({ services, selectedServices, selectedPets, onSelect, onNext, onBack }: ServicePickerProps) => {
  const toggleService = (service: ServiceItem) => {
    const isSelected = selectedServices.some(s => s.id === service.id);
    if (isSelected) {
      onSelect(selectedServices.filter(s => s.id !== service.id));
    } else {
      onSelect([...selectedServices, service]);
    }
  };

  const total = calcTotal(selectedPets, selectedServices);

  return (
    <div className="px-4 py-6 animate-fade-in-up">
      <h2 className="text-xl font-bold text-foreground mb-1">Choose Services</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Select what your pets need today ✨
      </p>

      <div className="space-y-3 mb-4">
        {services.map((service) => {
          const isSelected = selectedServices.some(s => s.id === service.id);
          const hasDog = selectedPets.some(p => p.type === 'dog');
          const hasCat = selectedPets.some(p => p.type === 'cat');

          return (
            <button
              key={service.id}
              onClick={() => toggleService(service)}
              className={cn(
                'w-full flex items-start gap-3 p-4 rounded-3xl border-2 transition-all text-left active:scale-[0.98]',
                isSelected
                  ? 'border-primary bg-secondary shadow-md'
                  : 'border-border bg-card'
              )}
            >
              <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                {serviceIconMap[service.icon] || <Sparkles className="w-5 h-5 text-primary" />}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground text-sm">{service.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{service.description}</p>
                <div className="flex gap-3 mt-2">
                  {hasDog && (
                    <span className="text-xs bg-muted rounded-full px-2 py-0.5">
                      🐕 ₹{service.dogPrice}
                    </span>
                  )}
                  {hasCat && (
                    <span className="text-xs bg-muted rounded-full px-2 py-0.5">
                      🐈 ₹{service.catPrice}
                    </span>
                  )}
                  <span className="text-xs text-muted-foreground">⏱ {service.duration}</span>
                </div>
              </div>
              <div className={cn(
                'w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1 transition-all',
                isSelected ? 'bg-primary' : 'bg-muted'
              )}>
                {isSelected && <Check className="w-3.5 h-3.5 text-primary-foreground" />}
              </div>
            </button>
          );
        })}
      </div>

      {selectedServices.length > 0 && (
        <div className="bg-secondary rounded-3xl p-4 mb-6 animate-scale-in">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs text-muted-foreground">{selectedServices.length} service(s) × {selectedPets.length} pet(s)</p>
              <p className="text-lg font-bold text-foreground">₹{total}</p>
            </div>
            <span className="text-2xl">💰</span>
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1 rounded-full h-12">Back</Button>
        <Button onClick={onNext} disabled={selectedServices.length === 0} className="flex-1 rounded-full h-12 font-semibold shadow-lg shadow-primary/25">
          Continue
        </Button>
      </div>
    </div>
  );
};

export default ServicePicker;
