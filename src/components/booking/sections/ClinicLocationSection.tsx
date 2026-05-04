import { useEffect, useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Search, MapPin, Star, Clock, Navigation, Check, AlertCircle } from 'lucide-react';
import type { Clinic } from '@/types';

interface ClinicLocationSectionProps {
  clinics: Clinic[];
  selected: Clinic | null;
  onSelect: (c: Clinic) => void;
  /** Auto-selected city (from a saved address). */
  preferredCity?: string | null;
  preferredState?: string | null;
}

// Local map driven entirely by clinics data so the picker only ever shows
// states/cities we actually have clinics for. Keeps mock data in one place.
const STATE_BY_CITY: Record<string, string> = {
  Ahmedabad: 'Gujarat',
  Surat: 'Gujarat',
  Vadodara: 'Gujarat',
  Rajkot: 'Gujarat',
  Mumbai: 'Maharashtra',
  Pune: 'Maharashtra',
};

const ClinicLocationSection = ({
  clinics,
  selected,
  onSelect,
  preferredCity,
  preferredState,
}: ClinicLocationSectionProps) => {
  // Build state → cities from clinic data.
  const { states, citiesByState } = useMemo(() => {
    const cmap = new Map<string, Set<string>>();
    clinics.forEach(c => {
      const st = STATE_BY_CITY[c.city] || 'Other';
      if (!cmap.has(st)) cmap.set(st, new Set());
      cmap.get(st)!.add(c.city);
    });
    const states = Array.from(cmap.keys()).sort();
    const citiesByState: Record<string, string[]> = {};
    states.forEach(s => (citiesByState[s] = Array.from(cmap.get(s)!).sort()));
    return { states, citiesByState };
  }, [clinics]);

  const [stateName, setStateName] = useState<string>(() => preferredState ?? '');
  const [city, setCity] = useState<string>(() => preferredCity ?? '');
  const [query, setQuery] = useState('');

  // If a preferred city becomes available later (after adding an address), default to it.
  useEffect(() => {
    if (preferredCity && !city) {
      const st = preferredState || STATE_BY_CITY[preferredCity];
      if (st) setStateName(st);
      setCity(preferredCity);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preferredCity, preferredState]);

  const cityList = stateName ? citiesByState[stateName] || [] : [];

  const filtered = useMemo(() => {
    if (!city) return [];
    return clinics.filter(c => {
      if (c.city !== city) return false;
      const q = query.trim().toLowerCase();
      return !q || c.name.toLowerCase().includes(q) || c.address.toLowerCase().includes(q);
    });
  }, [clinics, city, query]);

  return (
    <div className="space-y-4">
      {/* State */}
      <div>
        <label className="text-xs font-medium text-foreground mb-2 block">State</label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {states.map(s => (
            <button
              key={s}
              onClick={() => { setStateName(s); setCity(''); onSelect(null as unknown as Clinic); }}
              className={cn(
                'p-2.5 rounded-2xl border text-xs font-medium transition-all text-left',
                stateName === s ? 'border-primary bg-secondary' : 'border-border bg-card',
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* City */}
      {stateName && (
        <div className="animate-fade-in-up">
          <label className="text-xs font-medium text-foreground mb-2 block">City</label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {cityList.map(c => (
              <button
                key={c}
                onClick={() => { setCity(c); }}
                className={cn(
                  'p-2.5 rounded-2xl border text-xs font-medium transition-all text-left',
                  city === c ? 'border-primary bg-secondary' : 'border-border bg-card',
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Clinic list */}
      {city && (
        <div className="space-y-3 animate-fade-in-up">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={`Search clinics in ${city}`}
              className="rounded-full h-11 pl-9"
            />
          </div>

          {filtered.length === 0 ? (
            <div className="flex items-start gap-2 bg-muted rounded-2xl p-3">
              <AlertCircle className="w-4 h-4 text-muted-foreground mt-0.5" />
              <p className="text-xs text-muted-foreground">
                No clinics match your search in {city}.
              </p>
            </div>
          ) : (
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
                        {clinic.distance && clinic.distance !== '—' && (
                          <span className="flex items-center gap-1 text-[11px] text-primary font-medium">
                            <Navigation className="w-3 h-3" />{clinic.distance}
                          </span>
                        )}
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
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ClinicLocationSection;
