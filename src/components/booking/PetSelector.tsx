import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Plus, Check } from 'lucide-react';
import type { Pet, PetType } from '@/types';
import { generateId } from '@/types';
import { dogBreeds, catBreeds } from '@/data/mockData';

interface PetSelectorProps {
  pets: Pet[];
  selectedPets: Pet[];
  onSelect: (pets: Pet[]) => void;
  onAddPet: (pet: Pet) => void;
  onNext: () => void;
  onBack: () => void;
}

const PetSelector = ({ pets, selectedPets, onSelect, onAddPet, onNext, onBack }: PetSelectorProps) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPet, setNewPet] = useState({ name: '', type: 'dog' as PetType, breed: '', age: '', weight: '' });

  const togglePet = (pet: Pet) => {
    const isSelected = selectedPets.some(p => p.id === pet.id);
    if (isSelected) {
      onSelect(selectedPets.filter(p => p.id !== pet.id));
    } else {
      onSelect([...selectedPets, pet]);
    }
  };

  const handleAddPet = () => {
    if (!newPet.name || !newPet.breed) return;
    const pet: Pet = {
      id: generateId(),
      name: newPet.name,
      type: newPet.type,
      breed: newPet.breed,
      age: Number(newPet.age) || 1,
      weight: Number(newPet.weight) || 5,
    };
    onAddPet(pet);
    onSelect([...selectedPets, pet]);
    setNewPet({ name: '', type: 'dog', breed: '', age: '', weight: '' });
    setShowAddForm(false);
  };

  const breeds = newPet.type === 'dog' ? dogBreeds : catBreeds;

  return (
    <div className="px-4 py-6 animate-fade-in-up">
      <h2 className="text-xl font-bold text-foreground mb-1">Select Your Pets</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Who's getting pampered today? 🐶🐱
      </p>

      <div className="space-y-3 mb-4">
        {pets.map((pet) => {
          const isSelected = selectedPets.some(p => p.id === pet.id);
          return (
            <button
              key={pet.id}
              onClick={() => togglePet(pet)}
              className={cn(
                'w-full flex items-center gap-4 p-4 rounded-3xl border-2 transition-all active:scale-[0.98]',
                isSelected
                  ? 'border-primary bg-secondary shadow-md'
                  : 'border-border bg-card'
              )}
            >
              <span className="text-3xl">{pet.type === 'dog' ? '🐕' : '🐈'}</span>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-foreground text-sm">{pet.name}</h3>
                <p className="text-xs text-muted-foreground">{pet.breed} • {pet.age}y • {pet.weight}kg</p>
              </div>
              <div className={cn(
                'w-6 h-6 rounded-full flex items-center justify-center transition-all',
                isSelected ? 'bg-primary' : 'bg-muted'
              )}>
                {isSelected && <Check className="w-3.5 h-3.5 text-primary-foreground" />}
              </div>
            </button>
          );
        })}
      </div>

      {!showAddForm ? (
        <button
          onClick={() => setShowAddForm(true)}
          className="w-full flex items-center justify-center gap-2 p-4 rounded-3xl border-2 border-dashed border-border text-muted-foreground hover:border-primary hover:text-primary transition-all"
        >
          <Plus className="w-4 h-4" />
          <span className="text-sm font-medium">Add a Pet</span>
        </button>
      ) : (
        <div className="bg-card rounded-3xl border border-border p-4 space-y-3 animate-scale-in">
          <div className="flex gap-2">
            <button
              onClick={() => setNewPet(p => ({ ...p, type: 'dog', breed: '' }))}
              className={cn(
                'flex-1 py-2 rounded-2xl text-sm font-medium transition-all',
                newPet.type === 'dog' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              )}
            >
              🐕 Dog
            </button>
            <button
              onClick={() => setNewPet(p => ({ ...p, type: 'cat', breed: '' }))}
              className={cn(
                'flex-1 py-2 rounded-2xl text-sm font-medium transition-all',
                newPet.type === 'cat' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              )}
            >
              🐈 Cat
            </button>
          </div>
          <Input
            placeholder="Pet's name"
            value={newPet.name}
            onChange={e => setNewPet(p => ({ ...p, name: e.target.value }))}
            className="rounded-2xl"
          />
          <select
            value={newPet.breed}
            onChange={e => setNewPet(p => ({ ...p, breed: e.target.value }))}
            className="w-full h-10 rounded-2xl border border-input bg-background px-3 text-sm"
          >
            <option value="">Select breed</option>
            {breeds.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          <div className="flex gap-2">
            <Input
              placeholder="Age (years)"
              type="number"
              value={newPet.age}
              onChange={e => setNewPet(p => ({ ...p, age: e.target.value }))}
              className="rounded-2xl"
            />
            <Input
              placeholder="Weight (kg)"
              type="number"
              value={newPet.weight}
              onChange={e => setNewPet(p => ({ ...p, weight: e.target.value }))}
              className="rounded-2xl"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowAddForm(false)} className="flex-1 rounded-full">Cancel</Button>
            <Button onClick={handleAddPet} className="flex-1 rounded-full" disabled={!newPet.name || !newPet.breed}>Add Pet</Button>
          </div>
        </div>
      )}

      <div className="flex gap-3 mt-6">
        <Button variant="outline" onClick={onBack} className="flex-1 rounded-full h-12">Back</Button>
        <Button onClick={onNext} disabled={selectedPets.length === 0} className="flex-1 rounded-full h-12 font-semibold shadow-lg shadow-primary/25">
          Continue
        </Button>
      </div>
    </div>
  );
};

export default PetSelector;
