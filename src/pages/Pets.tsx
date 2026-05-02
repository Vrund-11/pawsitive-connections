import AppShell from '@/components/layout/AppShell';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight, PawPrint, Plus } from 'lucide-react';
import PetSection from '@/components/booking/sections/PetSection';
import { getCurrentUser, addPet as addPetStore } from '@/lib/userStore';
import type { Pet } from '@/types';

const Pets = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const [pets, setPets] = useState<Pet[]>(user?.pets ?? []);

  if (!user) {
    return (
      <AppShell>
        <div className="px-4 py-16 text-center max-w-md mx-auto">
          <span className="text-5xl block mb-4 animate-float">🐾</span>
          <h2 className="text-xl font-bold text-foreground mb-2">Login first</h2>
          <p className="text-sm text-muted-foreground mb-6">Login to save your pets</p>
          <Button onClick={() => navigate('/login?redirect=/pets')} className="rounded-full px-8 h-12 font-semibold">
            Login / Sign Up
          </Button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="px-4 py-6 max-w-2xl mx-auto">
        <h1 className="text-xl font-bold text-foreground mb-1 lg:text-2xl flex items-center gap-2">
          <PawPrint className="w-5 h-5 text-primary" />
          My Pets
        </h1>
        <p className="text-sm text-muted-foreground mb-6">Manage your fur babies 🐾</p>

        <PetSection
          savedPets={pets}
          selectedPets={[]}
          onChange={() => {}}
          onAddPet={(pet) => {
            const next = addPetStore(pet);
            if (next) setPets(next.pets);
          }}
        />
      </div>
    </AppShell>
  );
};

export default Pets;
