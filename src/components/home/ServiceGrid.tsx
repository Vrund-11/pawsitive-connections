import { serviceCategories } from '@/data/services';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { getServiceIcon } from '@/lib/serviceIcons';
import { Scissors, Stethoscope, Hospital, ShoppingBag } from 'lucide-react';

const fallbackIcon: Record<string, React.ComponentType<{ className?: string }>> = {
  grooming: Scissors,
  'vet-on-call': Stethoscope,
  'at-clinic': Hospital,
  'pet-accessories': ShoppingBag,
};

const ServiceGrid = () => {
  const navigate = useNavigate();

  return (
    <section className="px-4 py-6">
      <h2 className="text-lg font-bold text-foreground mb-4 lg:text-xl">Our Services</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {serviceCategories.map((service, i) => {
          const Icon = getServiceIcon(service.icon) ?? fallbackIcon[service.id] ?? Scissors;
          return (
            <button
              key={service.id}
              onClick={() => navigate(service.route)}
              className={cn(
                'group flex flex-col items-center gap-3 p-5 rounded-3xl border border-border bg-card transition-all',
                'hover:shadow-lg hover:border-primary/30 hover:-translate-y-0.5 active:scale-[0.98]',
                'animate-fade-in-up',
              )}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <Icon className="w-7 h-7 text-primary" />
              </div>
              <span className="text-sm font-semibold text-foreground text-center leading-tight">
                {service.name}
              </span>
              <span className="text-[11px] text-muted-foreground text-center leading-snug line-clamp-2">
                {service.description}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default ServiceGrid;
