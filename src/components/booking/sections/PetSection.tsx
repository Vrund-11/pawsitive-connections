import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { Plus, Check, Camera } from 'lucide-react';
import type { Pet, PetType } from '@/types';
import { generateId } from '@/types';
import { dogBreeds, catBreeds } from '@/data/mockData';

interface PetSectionProps {
  savedPets: Pet[];
  selectedPets: Pet[];
  onChange: (pets: Pet[]) => void;
  onAddPet: (pet: Pet) => void;
}

const PetSection = ({ savedPets, selectedPets, onChange, onAddPet }: PetSectionProps) => {
  const [showForm, setShowForm] = useState(savedPets.length === 0);
  const [form, setForm] = useState({
    name: '', type: 'dog' as PetType, breed: '', age: '', weight: '', notes: '', photo: '',
  });

  const toggle = (pet: Pet) => {
    const has = selectedPets.some(p => p.id === pet.id);
    onChange(has ? selectedPets.filter(p => p.id !== pet.id) : [...selectedPets, pet]);
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm(f => ({ ...f, photo: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  const handleAdd = () => {
    if (!form.name || !form.breed) return;
    const pet: Pet = {
      id: generateId(),
      name: form.name,
      type: form.type,
      breed: form.breed,
      age: Number(form.age) || 1,
      weight: Number(form.weight) || 5,
      notes: form.notes || undefined,
      photo: form.photo || undefined,
    };
    onAddPet(pet);
    onChange([...selectedPets, pet]);
    setForm({ name: '', type: 'dog', breed: '', age: '', weight: '', notes: '', photo: '' });
    setShowForm(false);
  };

  const breeds = form.type === 'dog' ? dogBreeds : catBreeds;

  return (
    <div className="space-y-3">
      {savedPets.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {savedPets.map(pet => {
            const sel = selectedPets.some(p => p.id === pet.id);
            return (
              <button
                key={pet.id}
                onClick={() => toggle(pet)}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-full border-2 transition-all text-sm',
                  sel ? 'border-primary bg-secondary text-foreground shadow-sm' : 'border-border bg-card text-foreground',
                )}
              >
                <span className="text-base">{pet.type === 'dog' ? '🐕' : '🐈'}</span>
                <span className="font-medium">{pet.name}</span>
                <span className="text-xs text-muted-foreground">{pet.breed}</span>
                {sel && <Check className="w-3.5 h-3.5 text-primary" />}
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
          Add a new pet
        </button>
      ) : (
        <div className="bg-card rounded-3xl border border-border p-4 space-y-3 animate-scale-in">
          <div className="flex gap-2">
            {(['dog', 'cat'] as PetType[]).map(t => (
              <button
                key={t}
                onClick={() => setForm(f => ({ ...f, type: t, breed: '' }))}
                className={cn(
                  'flex-1 py-2 rounded-2xl text-sm font-medium transition-all',
                  form.type === t ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
                )}
              >
                {t === 'dog' ? '🐕 Dog' : '🐈 Cat'}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <label className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center cursor-pointer overflow-hidden flex-shrink-0">
              {form.photo ? (
                <img src={form.photo} alt="pet" className="w-full h-full object-cover" />
              ) : (
                <Camera className="w-5 h-5 text-muted-foreground" />
              )}
              <input type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
            </label>
            <Input
              placeholder="Pet's name"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              className="rounded-2xl flex-1"
            />
          </div>
          <select
            value={form.breed}
            onChange={e => setForm(f => ({ ...f, breed: e.target.value }))}
            className="w-full h-10 rounded-2xl border border-input bg-background px-3 text-sm"
          >
            <option value="">Select breed</option>
            {breeds.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          <div className="flex gap-2">
            <Input placeholder="Age (years)" type="number" value={form.age} onChange={e => setForm(f => ({ ...f, age: e.target.value }))} className="rounded-2xl" />
            <Input placeholder="Weight (kg)" type="number" value={form.weight} onChange={e => setForm(f => ({ ...f, weight: e.target.value }))} className="rounded-2xl" />
          </div>
          <Textarea
            placeholder="Notes (allergies, behavior, etc.)"
            value={form.notes}
            onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
            className="rounded-2xl resize-none"
            rows={2}
          />
          <div className="flex gap-2">
            {savedPets.length > 0 && (
              <Button variant="outline" onClick={() => setShowForm(false)} className="flex-1 rounded-full">Cancel</Button>
            )}
            <Button onClick={handleAdd} className="flex-1 rounded-full" disabled={!form.name || !form.breed}>Save Pet</Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PetSection;
