import { Button } from '@/components/ui/button';
import { ClipboardList, Users, Home } from 'lucide-react';

interface HowItWorksProps {
  onNext: () => void;
}

const steps = [
  {
    icon: ClipboardList,
    emoji: '📋',
    title: 'Choose Your Service',
    description: 'Pick the services your pet needs — grooming, vet visit, or clinic appointment.',
  },
  {
    icon: Users,
    emoji: '🤝',
    title: 'We Match an Expert',
    description: 'Our system finds the best qualified professional near you within minutes.',
  },
  {
    icon: Home,
    emoji: '🏠',
    title: 'Service at Your Door',
    description: 'Sit back and relax while our expert takes care of your beloved pet.',
  },
];

const HowItWorks = ({ onNext }: HowItWorksProps) => {
  return (
    <div className="px-4 py-6 animate-fade-in-up">
      <h2 className="text-xl font-bold text-foreground mb-1">How It Works</h2>
      <p className="text-sm text-muted-foreground mb-6">
        3 simple steps to pamper your fur baby 🐾
      </p>

      <div className="space-y-4 mb-8">
        {steps.map((step, i) => (
          <div
            key={i}
            className="flex gap-4 bg-card rounded-3xl border border-border p-4 animate-fade-in-up"
            style={{ animationDelay: `${i * 150}ms` }}
          >
            <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-2xl flex-shrink-0">
              {step.emoji}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">{step.title}</h3>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <Button
        onClick={onNext}
        className="w-full rounded-full h-12 text-base font-semibold shadow-lg shadow-primary/25"
      >
        Let's Get Started 🐾
      </Button>
    </div>
  );
};

export default HowItWorks;
