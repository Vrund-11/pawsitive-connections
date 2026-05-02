import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { Pet, ServiceVariant } from '@/types';
import { getServiceIcon } from '@/lib/serviceIcons';

interface VariantSectionProps {
  variants: ServiceVariant[];
  selected: ServiceVariant | null;
  pets: Pet[];
  onSelect: (v: ServiceVariant) => void;
}

const VariantSection = ({ variants, selected, pets, onSelect }: VariantSectionProps) => {
  const hasDog = pets.some(p => p.type === 'dog');
  const hasCat = pets.some(p => p.type === 'cat');

  return (
    <div className="space-y-2">
      {variants.map(v => {
        const Icon = getServiceIcon(v.icon);
        const sel = selected?.id === v.id;
        return (
          <button
            key={v.id}
            onClick={() => onSelect(v)}
            className={cn(
              'w-full flex items-start gap-3 p-3 rounded-2xl border-2 transition-all text-left active:scale-[0.99]',
              sel ? 'border-primary bg-secondary shadow-sm' : 'border-border bg-card',
            )}
          >
            <div className="w-11 h-11 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
              <Icon className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground text-sm">{v.name}</h3>
              <p className="text-xs text-muted-foreground">{v.description}</p>
              <div className="flex flex-wrap items-center gap-2 mt-1.5">
                {hasDog && (
                  <span className="text-[11px] bg-muted rounded-full px-2 py-0.5">🐕 ₹{v.dogPrice}</span>
                )}
                {hasCat && (
                  <span className="text-[11px] bg-muted rounded-full px-2 py-0.5">🐈 ₹{v.catPrice}</span>
                )}
                <span className="text-[11px] text-muted-foreground">⏱ {v.duration}</span>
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
  );
};

export default VariantSection;
