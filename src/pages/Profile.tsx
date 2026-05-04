import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import { Button } from '@/components/ui/button';
import { LogOut, ChevronRight, PawPrint, MapPin, Phone, User as UserIcon } from 'lucide-react';
import type { User } from '@/types';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('canovet_current_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('canovet_current_user');
    navigate('/home');
  };

  if (!user) {
    return (
      <AppShell>
        <div className="px-4 py-16 text-center max-w-md mx-auto">
          <span className="text-5xl block mb-4 animate-float">🐾</span>
          <h2 className="text-xl font-bold text-foreground mb-2">Join Canovet</h2>
          <p className="text-sm text-muted-foreground mb-6">Login to manage your pets and bookings</p>
          <Button onClick={() => navigate('/login?redirect=/profile')} className="rounded-full px-8 h-12 font-semibold shadow-lg shadow-primary/25">
            Login / Sign Up
          </Button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="px-4 py-6 max-w-3xl mx-auto">
        <div className="lg:grid lg:grid-cols-2 lg:gap-6">
          {/* User Card */}
          <div className="lg:col-span-2 bg-card rounded-3xl border border-border p-5 mb-6 animate-fade-in-up">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <UserIcon className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">{user.name}</h2>
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Phone className="w-3 h-3" />
                  <span>+91 {user.phone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pets */}
          <div className="mb-6 lg:mb-0 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <PawPrint className="w-4 h-4 text-primary" />
                My Pets
              </h3>
              <span className="text-xs text-muted-foreground">{user.pets.length} pets</span>
            </div>
            <div className="space-y-2">
              {user.pets.length === 0 ? (
                <p className="text-sm text-muted-foreground bg-card rounded-3xl border border-border p-4 text-center">
                  No pets added yet. Add one while booking! 🐾
                </p>
              ) : (
                user.pets.map(pet => (
                  <div key={pet.id} className="flex items-center gap-3 bg-card rounded-3xl border border-border p-4">
                    <span className="text-2xl">{pet.type === 'dog' ? '🐕' : '🐈'}</span>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-foreground">{pet.name}</h4>
                      <p className="text-xs text-muted-foreground">{pet.breed} • {pet.age}y • {pet.weight}kg</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Addresses */}
          <div className="mb-8 lg:mb-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                My Addresses
              </h3>
              <span className="text-xs text-muted-foreground">{user.addresses.length} saved</span>
            </div>
            <div className="space-y-2">
              {user.addresses.length === 0 ? (
                <p className="text-sm text-muted-foreground bg-card rounded-3xl border border-border p-4 text-center">
                  No addresses saved yet. Add one while booking! 🏠
                </p>
              ) : (
                user.addresses.map(addr => (
                  <div key={addr.id} className="flex items-center gap-3 bg-card rounded-3xl border border-border p-4">
                    <div className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-foreground">{addr.label}</h4>
                      <p className="text-xs text-muted-foreground">{addr.house}, {addr.area}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Logout */}
        <Button
          variant="outline"
          onClick={handleLogout}
          className="w-full max-w-md mx-auto block rounded-full h-12 text-destructive border-destructive/30 hover:bg-destructive/5 mt-4"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </AppShell>
  );
};

export default Profile;
