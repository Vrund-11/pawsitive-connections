import { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Search, MapPin, Star, Clock, Navigation, Check } from 'lucide-react';
import type { Clinic } from '@/types';

interface ClinicSectionProps {
  clinics: Clinic[];
  selected: Clinic | null;
  onSelect: (c: Clinic) => void;
}

const ClinicSection = ({ clinics, selected, onSelect }: ClinicSectionProps) => {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState<string>('All');

  const cities = useMemo(() => ['All', ...Array.from(new Set(clinics.map(c => c.city)))], [clinics]);

  const filtered = useMemo(() => {
    return clinics.filter(c => {
      const matchCity = city === 'All' || c.city === city;
      const q = query.trim().toLowerCase();
      const matchQ = !q || c.name.toLowerCase().includes(q) || c.address.toLowerCase().includes(q);
      return matchCity && matchQ;
    });
  }, [clinics, query, city]);

  return (
    <div className="space-y-3">
      <div className="sticky top-14 z-10 bg-background/95 backdrop-blur-sm py-2 -mx-1 px-1">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search clinic by name or area"
            className="rounded-full h-11 pl-9"
          />
        </div>
        <div className="flex gap-2 mt-2 overflow-x-auto no-scrollbar">
          {cities.map(c => (
            <button
              key={c}
              onClick={() => setCity(c)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-colors',
                city === c ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-muted-foreground border-border',
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map(clinic => {
          const sel = selected?.id === clinic.id;
          return (
            <button
              key={clinic.id}
              onClick={() => onSelect(clinic)}
              className={cn(
                'w-full flex items-start gap-3 p-3 rounded-2xl border-2 transition-all text-left active:scale-[0.99]',
                sel ? 'border-primary bg-secondary shadow-sm' : 'border-border bg-card',
              )}
            >
              <div className="w-11 h-11 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground text-sm truncate">{clinic.name}</h3>
                <p className="text-xs text-muted-foreground truncate">{clinic.address}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-1.5">
                  <span className="flex items-center gap-1 text-[11px] text-foreground font-medium">
                    <Star className="w-3 h-3 text-primary fill-primary" />{clinic.rating}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Clock className="w-3 h-3" />{clinic.timing}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-primary font-medium">
                    <Navigation className="w-3 h-3" />{clinic.distance}
                  </span>
                </div>
              </div>
              <div className={cn(
                'w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-1',
                sel ? 'bg-primary' : 'bg-muted',
              )}>
                {sel && <Check className="w-3 h-3 text-primary-foreground" />}
              </div>
            </button>
          );
        })}
        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-6">No clinics match your search.</p>
        )}
      </div>
    </div>
  );
};

export default ClinicSection;
