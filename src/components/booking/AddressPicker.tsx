import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Check, Plus, MapPin, Home, Briefcase } from 'lucide-react';
import type { Address } from '@/types';
import { generateId } from '@/types';

interface AddressPickerProps {
  addresses: Address[];
  selectedAddress: Address | null;
  selectedCity: string;
  selectedState: string;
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

const AddressPicker = ({ addresses, selectedAddress, selectedCity, selectedState, onSelect, onAddAddress, onNext, onBack }: AddressPickerProps) => {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ label: 'Home', house: '', area: '', pincode: '' });

  const handleAdd = () => {
    if (!form.house || !form.area || !form.pincode) return;
    const address: Address = {
      id: generateId(),
      label: form.label,
      house: form.house,
      area: form.area,
      city: selectedCity,
      state: selectedState,
      pincode: form.pincode,
    };
    onAddAddress(address);
    onSelect(address);
    setForm({ label: 'Home', house: '', area: '', pincode: '' });
    setShowForm(false);
  };

  const filteredAddresses = addresses.filter(a => a.city === selectedCity);

  return (
    <div className="px-4 py-6 animate-fade-in-up">
      <h2 className="text-xl font-bold text-foreground mb-1">Delivery Address</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Where should we come? 🏠
      </p>

      <div className="space-y-3 mb-4">
        {filteredAddresses.map((addr) => {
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
                <p className="text-xs text-muted-foreground">{addr.city} - {addr.pincode}</p>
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
          <Input placeholder="House / Flat / Floor" value={form.house} onChange={e => setForm(f => ({ ...f, house: e.target.value }))} className="rounded-2xl" />
          <Input placeholder="Area / Locality" value={form.area} onChange={e => setForm(f => ({ ...f, area: e.target.value }))} className="rounded-2xl" />
          <div className="flex gap-2">
            <Input value={selectedCity} disabled className="rounded-2xl flex-1 bg-muted" />
            <Input placeholder="Pincode" value={form.pincode} onChange={e => setForm(f => ({ ...f, pincode: e.target.value }))} className="rounded-2xl w-28" />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowForm(false)} className="flex-1 rounded-full">Cancel</Button>
            <Button onClick={handleAdd} className="flex-1 rounded-full" disabled={!form.house || !form.area || !form.pincode}>Save</Button>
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
