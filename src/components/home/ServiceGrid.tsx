import { serviceCategories } from '@/data/services';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { getServiceIcon } from '@/lib/serviceIcons';
import { Scissors, Stethoscope, Hospital, ShoppingBag, Utensils } from 'lucide-react';

const fallbackIcon: Record<string, React.ComponentType<{ className?: string }>> = {
  grooming: Scissors,
  'vet-on-call': Stethoscope,
  'at-clinic': Hospital,
  'pet-accessories': ShoppingBag,
  'pet-food': Utensils,
};

const ServiceGrid = () => {
  const navigate = useNavigate();

  return (
    <section className="px-4 py-6">
      <h2 className="text-lg font-bold text-foreground mb-4 lg:text-xl">Our Services</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {serviceCategories.map((service, i) => {
          const Icon = getServiceIcon(service.icon) ?? fallbackIcon[service.id] ?? Scissors;
          const inactive = !service.active;

          const cardClass = cn(
            'group relative flex flex-col items-center gap-3 p-5 rounded-3xl border border-border bg-card transition-all animate-fade-in-up',
            inactive
              ? 'opacity-90 cursor-not-allowed'
              : 'hover:shadow-lg hover:border-primary/30 hover:-translate-y-0.5 active:scale-[0.98]',
          );

          const inner = (
            <>
              {inactive && (
                <span className="absolute top-2 right-2 text-[9px] font-bold uppercase tracking-wide bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                  Coming Soon
                </span>
              )}
              <div className={cn(
                'w-14 h-14 rounded-2xl flex items-center justify-center transition-colors',
                inactive ? 'bg-muted' : 'bg-secondary group-hover:bg-primary/10',
              )}>
                <Icon className={cn('w-7 h-7', inactive ? 'text-muted-foreground' : 'text-primary')} />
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
