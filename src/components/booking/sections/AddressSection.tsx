import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Plus, Check, MapPin, Home, Briefcase, AlertCircle } from 'lucide-react';
import { states, cities } from '@/data/locations';
import type { Address } from '@/types';
import { generateId } from '@/types';

interface AddressSectionProps {
  savedAddresses: Address[];
  selected: Address | null;
  onSelect: (a: Address) => void;
  onAddAddress: (a: Address) => void;
}

const labelIcons: Record<string, React.ReactNode> = {
  Home: <Home className="w-4 h-4" />,
  Office: <Briefcase className="w-4 h-4" />,
  Other: <MapPin className="w-4 h-4" />,
};

const AddressSection = ({ savedAddresses, selected, onSelect, onAddAddress }: AddressSectionProps) => {
  const [showForm, setShowForm] = useState(savedAddresses.length === 0);
  const [formState, setFormState] = useState('');
  const [formCity, setFormCity] = useState('');
  const [form, setForm] = useState({ label: 'Home', house: '', area: '', pincode: '' });

  const stateCities = formState ? cities[formState] || [] : [];

  const isCityActive = (cityName: string) =>
    (cities[formState] || []).find(c => c.name === cityName)?.active ?? false;

  const handleAdd = () => {
    if (!form.house || !form.area || !form.pincode || !formCity || !formState) return;
    const addr: Address = {
      id: generateId(),
      label: form.label,
      house: form.house,
      area: form.area,
      city: formCity,
      state: formState,
      pincode: form.pincode,
    };
    onAddAddress(addr);
    onSelect(addr);
    setForm({ label: 'Home', house: '', area: '', pincode: '' });
    setFormState('');
    setFormCity('');
    setShowForm(false);
  };

  return (
    <div className="space-y-3">
      {savedAddresses.length > 0 && (
        <div className="space-y-2">
          {savedAddresses.map(a => {
            const sel = selected?.id === a.id;
            return (
              <button
                key={a.id}
                onClick={() => onSelect(a)}
                className={cn(
                  'w-full flex items-start gap-3 p-3 rounded-2xl border-2 transition-all text-left',
                  sel ? 'border-primary bg-secondary' : 'border-border bg-card',
                )}
              >
                <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                  {labelIcons[a.label] || <MapPin className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-sm">{a.label}</h3>
                  <p className="text-xs text-muted-foreground truncate">{a.house}, {a.area}</p>
                  <p className="text-[11px] text-muted-foreground">{a.city}, {a.state} - {a.pincode}</p>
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

      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="w-full flex items-center justify-center gap-2 p-3 rounded-2xl border-2 border-dashed border-border text-muted-foreground hover:border-primary hover:text-primary transition-all text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Add new address
        </button>
      ) : (
        <div className="bg-card rounded-3xl border border-border p-4 space-y-3 animate-scale-in">
          <div className="flex gap-2">
            {['Home', 'Office', 'Other'].map(label => (
              <button
                key={label}
                onClick={() => setForm(f => ({ ...f, label }))}
                className={cn(
                  'flex-1 py-2 rounded-2xl text-xs font-medium transition-all',
                  form.label === label ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div>
            <label className="text-xs font-medium text-foreground mb-2 block">State</label>
            <div className="grid grid-cols-2 gap-2">
              {states.map(s => (
                <button
                  key={s.name}
                  onClick={() => s.active && (setFormState(s.name), setFormCity(''))}
                  className={cn(
                    'p-2.5 rounded-2xl border text-xs font-medium transition-all text-left',
                    !s.active && 'opacity-50 cursor-not-allowed',
                    formState === s.name ? 'border-primary bg-secondary text-foreground' : 'border-border bg-background text-foreground',
                  )}
                >
                  {s.name}
                  {!s.active && <span className="block text-[8px] text-muted-foreground">Coming Soon</span>}
                </button>
              ))}
            </div>
          </div>

          {formState && (
            <div className="animate-fade-in-up">
              <label className="text-xs font-medium text-foreground mb-2 block">City</label>
              <div className="grid grid-cols-2 gap-2">
                {stateCities.map(c => (
                  <button
                    key={c.name}
                    onClick={() => c.active && setFormCity(c.name)}
                    className={cn(
                      'p-2.5 rounded-2xl border text-xs font-medium transition-all text-left',
                      !c.active && 'opacity-50 cursor-not-allowed',
                      formCity === c.name ? 'border-primary bg-secondary text-foreground' : 'border-border bg-background text-foreground',
                    )}
                  >
                    {c.name}
                    {!c.active && <span className="block text-[8px] text-muted-foreground">Coming Soon</span>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {formCity && !isCityActive(formCity) && (
            <div className="flex items-start gap-2 bg-destructive/10 rounded-2xl p-3">
              <AlertCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
              <p className="text-xs text-foreground">We're not in {formCity} yet.</p>
            </div>
          )}

          {formCity && isCityActive(formCity) && (
            <div className="space-y-3 animate-fade-in-up">
              <Input placeholder="House / Flat / Floor" value={form.house} onChange={e => setForm(f => ({ ...f, house: e.target.value }))} className="rounded-2xl" />
              <Input placeholder="Area / Locality" value={form.area} onChange={e => setForm(f => ({ ...f, area: e.target.value }))} className="rounded-2xl" />
              <div className="flex gap-2">
                <Input value={formCity} disabled className="rounded-2xl flex-1 bg-muted" />
                <Input placeholder="Pincode" value={form.pincode} onChange={e => setForm(f => ({ ...f, pincode: e.target.value }))} className="rounded-2xl w-28" />
              </div>
            </div>
          )}

          <div className="flex gap-2">
            {savedAddresses.length > 0 && (
              <Button variant="outline" onClick={() => { setShowForm(false); setFormState(''); setFormCity(''); }} className="flex-1 rounded-full">Cancel</Button>
            )}
            <Button onClick={handleAdd} className="flex-1 rounded-full" disabled={!form.house || !form.area || !form.pincode || !formCity}>Save Address</Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddressSection;
