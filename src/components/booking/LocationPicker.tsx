import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MapPin, AlertCircle } from 'lucide-react';
import { states, cities } from '@/data/locations';

interface LocationPickerProps {
  selectedState: string;
  selectedCity: string;
  onSelectState: (state: string) => void;
  onSelectCity: (city: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const LocationPicker = ({ selectedState, selectedCity, onSelectState, onSelectCity, onNext, onBack }: LocationPickerProps) => {
  const stateCities = selectedState ? cities[selectedState] || [] : [];

  return (
    <div className="px-4 py-6 animate-fade-in-up">
      <h2 className="text-xl font-bold text-foreground mb-1">Select Location</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Where should we send our expert? 📍
      </p>

      <div className="mb-6">
        <label className="text-sm font-medium text-foreground mb-3 block">State</label>
        <div className="grid grid-cols-2 gap-2">
          {states.map((state) => (
            <button
              key={state.name}
              onClick={() => {
                if (state.active) {
                  onSelectState(state.name);
                  onSelectCity('');
                }
              }}
              className={cn(
                'p-3 rounded-2xl border-2 text-sm font-medium transition-all text-left',
                !state.active && 'opacity-50 cursor-not-allowed',
                selectedState === state.name
                  ? 'border-primary bg-secondary text-foreground'
                  : 'border-border bg-card text-foreground'
              )}
            >
              <span>{state.name}</span>
              {!state.active && (
                <span className="block text-[9px] text-muted-foreground mt-0.5">Coming Soon</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {selectedState && (
        <div className="mb-6 animate-fade-in-up">
          <label className="text-sm font-medium text-foreground mb-3 block">City</label>
          <div className="grid grid-cols-2 gap-2">
            {stateCities.map((city) => (
              <button
                key={city.name}
                onClick={() => city.active && onSelectCity(city.name)}
                className={cn(
                  'p-3 rounded-2xl border-2 text-sm font-medium transition-all text-left',
                  !city.active && 'opacity-50 cursor-not-allowed',
                  selectedCity === city.name
                    ? 'border-primary bg-secondary text-foreground'
                    : 'border-border bg-card text-foreground'
                )}
              >
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3 h-3" />
                  <span>{city.name}</span>
                </div>
                {!city.active && (
                  <span className="block text-[9px] text-muted-foreground mt-0.5">Coming Soon</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedCity && (
        <div className="flex items-start gap-2 bg-accent/10 rounded-2xl p-3 mb-6 animate-scale-in">
          <AlertCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
          <p className="text-xs text-foreground">
            We're currently serving in <strong>{selectedCity}</strong>. More cities launching soon! 🚀
          </p>
        </div>
      )}

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1 rounded-full h-12">Back</Button>
        <Button onClick={onNext} disabled={!selectedCity} className="flex-1 rounded-full h-12 font-semibold shadow-lg shadow-primary/25">
          Continue
        </Button>
      </div>
    </div>
  );
};

export default LocationPicker;
