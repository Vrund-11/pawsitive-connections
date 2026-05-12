import { serviceCategories } from '@/data/services';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { getServiceIcon } from '@/lib/serviceIcons';
import { Scissors, Stethoscope, Hospital, ShoppingBag, Utensils } from 'lucide-react';

const fallbackIcon: Record<string, React.ComponentType<{ className?: string }>> = {
  grooming: Scissors,
  'vet-consultation': Stethoscope,
  'vet-on-call': Stethoscope,
  'at-clinic': Hospital,
  'pet-accessories': ShoppingBag,
  'pet-food': Utensils,
};

const tints: Record<string, string> = {
  grooming: 'bg-svc-grooming-soft text-svc-grooming',
  'vet-consultation': 'bg-svc-vet-soft text-svc-vet',
  'pet-accessories': 'bg-svc-accessories-soft text-svc-accessories',
  'pet-food': 'bg-svc-food-soft text-svc-food',
};

const ServiceGrid = () => {
  const navigate = useNavigate();

  return (
    <section className="px-4 py-6">
      <h2 className="text-xl font-serif text-foreground mb-4 lg:text-2xl">Our Services</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {serviceCategories.map((service, i) => {
          const Icon = getServiceIcon(service.icon) ?? fallbackIcon[service.id] ?? Scissors;
          const inactive = !service.active;

          const cardClass = cn(
            'group relative flex flex-col items-center gap-3 p-5 rounded-3xl border border-border bg-card shadow-card transition-all animate-fade-in-up',
            inactive
              ? 'opacity-95 cursor-not-allowed'
              : 'hover:shadow-elevated hover:border-primary/30 hover:-translate-y-0.5 active:scale-[0.98]',
          );

          const tint = tints[service.id] ?? 'bg-secondary text-primary';

          const inner = (
            <>
              {inactive && (
                <span className="absolute top-2 right-2 text-[9px] font-bold uppercase tracking-wide bg-accent/10 text-accent px-2 py-0.5 rounded-full">
                  Coming Soon
                </span>
              )}
              <div className={cn(
                'w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105',
                inactive ? 'bg-muted text-muted-foreground' : tint,
              )}>
                <Icon className="w-7 h-7" />
              </div>
              <span className="text-sm font-semibold text-foreground text-center leading-tight">
                {service.name}
              </span>
              <span className="text-[11px] text-muted-foreground text-center leading-snug line-clamp-2">
                {service.description}
              </span>
            </>
          );

          if (inactive) {
            return (
              <div
                key={service.id}
                className={cardClass}
                style={{ animationDelay: `${i * 80}ms` }}
                aria-disabled="true"
              >
                {inner}
              </div>
            );
          }

          return (
            <button
              key={service.id}
              onClick={() => navigate(service.route)}
              className={cardClass}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {inner}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default ServiceGrid;
