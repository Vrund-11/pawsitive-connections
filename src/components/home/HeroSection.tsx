import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative px-4 pt-6 pb-8 lg:pt-16 lg:pb-16 overflow-hidden">
      <div className="absolute top-4 right-4 text-6xl opacity-20 animate-float select-none lg:text-8xl lg:right-16">
        🐾
      </div>
      <div className="absolute bottom-2 left-6 text-4xl opacity-10 animate-float select-none lg:text-6xl lg:left-16" style={{ animationDelay: '1s' }}>
        🐕
      </div>

      <div className="relative z-10 lg:max-w-2xl">
        <div className="inline-flex items-center gap-1.5 bg-secondary rounded-full px-3 py-1 text-xs font-medium text-primary mb-4 lg:text-sm lg:px-4 lg:py-1.5">
          <Heart className="w-3 h-3 fill-primary lg:w-4 lg:h-4" />
          Because they're family
        </div>

        <h1 className="text-3xl font-bold text-foreground leading-tight mb-2 lg:text-5xl lg:leading-tight">
          Expert Pet Care,{' '}
          <span className="text-primary">Right at Your Doorstep</span>
        </h1>

        <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-[280px] lg:max-w-md lg:text-base">
          Grooming, vet visits & more — trusted professionals who love your fur babies as much as you do 🧡
        </p>

        <Button
          onClick={() => navigate('/book/grooming')}
          className="rounded-full px-6 h-12 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all lg:px-8 lg:h-14 lg:text-lg"
        >
          Book a Service 🐾
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
