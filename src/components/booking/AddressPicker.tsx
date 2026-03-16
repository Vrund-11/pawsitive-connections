import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Check, Plus, MapPin, Home, Briefcase, AlertCircle } from 'lucide-react';
import { states, cities } from '@/data/locations';
import type { Address } from '@/types';
import { generateId } from '@/types';

interface AddressPickerProps {
  addresses: Address[];
  selectedAddress: Address | null;
  onSelect: (address: Address) => void;
  onAddAddress: (address: Address) => void;
  onNext: () => void;
  onBack: () => void;
}

const labelIcons: Record<string, React.ReactNode> = {
  Home: <Home className="w-4 h-4" />,
  Office: <Briefcase className="w-4 h-4" />,
  Other: <MapPin className="w-4 h-4" />,
};

const AddressPicker = ({ addresses, selectedAddress, onSelect, onAddAddress, onNext, onBack }: AddressPickerProps) => {
  const [showForm, setShowForm] = useState(false);
  const [formState, setFormState] = useState('');
  const [formCity, setFormCity] = useState('');
  const [form, setForm] = useState({ label: 'Home', house: '', area: '', pincode: '' });

  const stateCities = formState ? cities[formState] || [] : [];

  const handleAdd = () => {
    if (!form.house || !form.area || !form.pincode || !formCity) return;
    const address: Address = {
      id: generateId(),
      label: form.label,
      house: form.house,
      area: form.area,
      city: formCity,
      state: formState,
      pincode: form.pincode,
    };
    onAddAddress(address);
    onSelect(address);
    setForm({ label: 'Home', house: '', area: '', pincode: '' });
    setFormState('');
    setFormCity('');
    setShowForm(false);
  };

  const isCityActive = (cityName: string) => {
    const cityList = cities[formState] || [];
    const city = cityList.find(c => c.name === cityName);
    return city?.active ?? false;
  };

  return (
    <div className="px-4 py-6 animate-fade-in-up">
      <h2 className="text-xl font-bold text-foreground mb-1">Delivery Address</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Where should we come? 🏠
      </p>

      <div className="space-y-3 mb-4">
        {addresses.map((addr) => {
          const isSelected = selectedAddress?.id === addr.id;
          return (
            <button
              key={addr.id}
              onClick={() => onSelect(addr)}
              className={cn(
                'w-full flex items-start gap-3 p-4 rounded-3xl border-2 transition-all text-left active:scale-[0.98]',
                isSelected ? 'border-primary bg-secondary shadow-md' : 'border-border bg-card'
              )}
            >
              <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center flex-shrink-0">
                {labelIcons[addr.label] || <MapPin className="w-4 h-4" />}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground text-sm">{addr.label}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{addr.house}, {addr.area}</p>
                <p className="text-xs text-muted-foreground">{addr.city}, {addr.state} - {addr.pincode}</p>
              </div>
              <div className={cn(
                'w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all',
                isSelected ? 'bg-primary' : 'bg-muted'
              )}>
                {isSelected && <Check className="w-3.5 h-3.5 text-primary-foreground" />}
              </div>
            </button>
          );
        })}
      </div>

      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="w-full flex items-center justify-center gap-2 p-4 rounded-3xl border-2 border-dashed border-border text-muted-foreground hover:border-primary hover:text-primary transition-all"
        >
          <Plus className="w-4 h-4" />
          <span className="text-sm font-medium">Add New Address</span>
        </button>
      ) : (
        <div className="bg-card rounded-3xl border border-border p-4 space-y-3 animate-scale-in">
          <div className="flex gap-2">
            {['Home', 'Office', 'Other'].map((label) => (
              <button
                key={label}
                onClick={() => setForm(f => ({ ...f, label }))}
                className={cn(
                  'flex-1 py-2 rounded-2xl text-xs font-medium transition-all',
                  form.label === label ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div>
            <label className="text-xs font-medium text-foreground mb-2 block">State</label>
            <div className="grid grid-cols-2 gap-2">
              {states.map((state) => (
                <button
                  key={state.name}
                  onClick={() => {
                    if (state.active) {
                      setFormState(state.name);
                      setFormCity('');
                    }
                  }}
                  className={cn(
                    'p-2.5 rounded-2xl border text-xs font-medium transition-all text-left',
                    !state.active && 'opacity-50 cursor-not-allowed',
                    formState === state.name
                      ? 'border-primary bg-secondary text-foreground'
                      : 'border-border bg-background text-foreground'
                  )}
                >
                  {state.name}
                  {!state.active && <span className="block text-[8px] text-muted-foreground">Coming Soon</span>}
                </button>
              ))}
            </div>
          </div>

          {formState && (
            <div className="animate-fade-in-up">
              <label className="text-xs font-medium text-foreground mb-2 block">City</label>
              <div className="grid grid-cols-2 gap-2">
                {stateCities.map((city) => (
                  <button
                    key={city.name}
                    onClick={() => city.active && setFormCity(city.name)}
                    className={cn(
                      'p-2.5 rounded-2xl border text-xs font-medium transition-all text-left',
                      !city.active && 'opacity-50 cursor-not-allowed',
                      formCity === city.name
                        ? 'border-primary bg-secondary text-foreground'
                        : 'border-border bg-background text-foreground'
                    )}
                  >
                    {city.name}
                    {!city.active && <span className="block text-[8px] text-muted-foreground">Coming Soon</span>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {formCity && !isCityActive(formCity) && (
            <div className="flex items-start gap-2 bg-destructive/10 rounded-2xl p-3">
              <AlertCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
              <p className="text-xs text-foreground">We're not available in {formCity} yet. Stay tuned!</p>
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
            <Button variant="outline" onClick={() => { setShowForm(false); setFormState(''); setFormCity(''); }} className="flex-1 rounded-full">Cancel</Button>
            <Button onClick={handleAdd} className="flex-1 rounded-full" disabled={!form.house || !form.area || !form.pincode || !formCity}>Save</Button>
          </div>
        </div>
      )}

      <div className="flex gap-3 mt-6">
        <Button variant="outline" onClick={onBack} className="flex-1 rounded-full h-12">Back</Button>
        <Button onClick={onNext} disabled={!selectedAddress} className="flex-1 rounded-full h-12 font-semibold shadow-lg shadow-primary/25">
          Continue
        </Button>
      </div>
    </div>
  );
};

export default AddressPicker;
