import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import AppShell from '@/components/layout/AppShell';
import { ShoppingBag, Bell, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const Accessories = () => {
  const navigate = useNavigate();
  return (
    <AppShell>
      <div className="px-4 py-10 max-w-md mx-auto text-center">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-muted-foreground text-sm mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="relative w-40 h-40 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full bg-secondary animate-pulse-soft" />
          <div className="absolute inset-6 rounded-full bg-primary/10 flex items-center justify-center animate-float">
            <ShoppingBag className="w-14 h-14 text-primary" />
          </div>
          <span className="absolute -top-2 -right-2 text-3xl animate-float" style={{ animationDelay: '0.4s' }}>🎁</span>
          <span className="absolute -bottom-2 -left-2 text-3xl animate-float" style={{ animationDelay: '0.8s' }}>🦴</span>
        </div>

        <h1 className="text-2xl font-bold text-foreground mb-2">Pet Accessories</h1>
        <p className="text-sm text-muted-foreground mb-1">Toys, beds, collars, treats and more.</p>
        <p className="text-sm text-foreground font-medium mb-8">We're getting the shelves ready 🐾</p>

        <Button
          onClick={() => toast.success("We'll notify you the moment it's live! 💛")}
          className="rounded-full px-8 h-12 font-semibold shadow-lg shadow-primary/25"
        >
          <Bell className="w-4 h-4 mr-2" />
          Notify Me
        </Button>
        <Button variant="outline" onClick={() => navigate('/home')} className="rounded-full px-8 h-12 mt-3 ml-2">
          Back to Home
        </Button>
      </div>
    </AppShell>
  );
};

export default Accessories;
