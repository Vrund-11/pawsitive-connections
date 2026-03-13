import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative px-4 pt-6 pb-8 overflow-hidden">
      <div className="absolute top-4 right-4 text-6xl opacity-20 animate-float select-none">
        🐾
      </div>
      <div className="absolute bottom-2 left-6 text-4xl opacity-10 animate-float select-none" style={{ animationDelay: '1s' }}>
        🐕
      </div>

      <div className="relative z-10">
        <div className="inline-flex items-center gap-1.5 bg-secondary rounded-full px-3 py-1 text-xs font-medium text-primary mb-4">
          <Heart className="w-3 h-3 fill-primary" />
          Because they're family
        </div>

        <h1 className="text-3xl font-bold text-foreground leading-tight mb-2">
          Expert Pet Care,{' '}
          <span className="text-primary">Right at Your Doorstep</span>
        </h1>

        <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-[280px]">
          Grooming, vet visits & more — trusted professionals who love your fur babies as much as you do 🧡
        </p>

        <Button
          onClick={() => navigate('/book/grooming')}
          className="rounded-full px-6 h-12 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
        >
          Book a Service 🐾
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
