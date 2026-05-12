import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getCurrentUser } from '@/lib/userStore';
import type { User } from '@/types';

const SPLASH_MIN_MS = 1500;

const Splash = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<'splash' | 'name'>('splash');
  const [name, setName] = useState('');

  useEffect(() => {
    const start = Date.now();
    const t = setTimeout(() => {
      const elapsed = Date.now() - start;
      const wait = Math.max(0, SPLASH_MIN_MS - elapsed);
      setTimeout(() => {
        const user = getCurrentUser();
        if (user?.name) {
          navigate('/home', { replace: true });
        } else {
          setPhase('name');
        }
      }, wait);
    }, 0);
    return () => clearTimeout(t);
  }, [navigate]);

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const user: User = { name: trimmed, phone: '', pets: [], addresses: [] };
    localStorage.setItem('canovet_current_user', JSON.stringify(user));
    navigate('/home', { replace: true });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary via-background to-background flex flex-col items-center justify-center px-6 pt-safe">
      <div className="flex flex-col items-center text-center max-w-md w-full">
        <div className="text-7xl mb-4 animate-float">🐾</div>
        <h1 className="font-serif text-5xl text-foreground">
          Cano<span className="text-accent italic">vet</span>
        </h1>
        <p className="text-sm text-muted-foreground mt-3">Loving care for every paw</p>

        {phase === 'splash' && (
          <div className="mt-10 flex gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="w-2 h-2 rounded-full bg-primary/60 animate-pulse [animation-delay:120ms]" />
            <span className="w-2 h-2 rounded-full bg-primary/30 animate-pulse [animation-delay:240ms]" />
          </div>
        )}

        {phase === 'name' && (
          <div className="mt-10 w-full animate-fade-in-up space-y-3">
            <p className="text-sm text-foreground font-medium">What should we call you?</p>
            <Input
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
              className="rounded-2xl h-12 text-base text-center"
              autoFocus
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            />
            <Button
              onClick={handleSubmit}
              disabled={!name.trim()}
              className="w-full rounded-full h-12 text-base font-semibold shadow-lg shadow-primary/25"
            >
              Let's Go 🐾
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Splash;
