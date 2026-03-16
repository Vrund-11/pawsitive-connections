import { serviceCategories } from '@/data/services';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Scissors, Stethoscope, Hospital, Beef, GraduationCap } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  scissors: <Scissors className="w-7 h-7 text-primary" />,
  stethoscope: <Stethoscope className="w-7 h-7 text-primary" />,
  hospital: <Hospital className="w-7 h-7 text-primary" />,
  beef: <Beef className="w-7 h-7 text-primary" />,
  'graduation-cap': <GraduationCap className="w-7 h-7 text-primary" />,
};

const ServiceGrid = () => {
  const navigate = useNavigate();

  return (
    <section className="px-4 py-6">
      <h2 className="text-lg font-bold text-foreground mb-4 lg:text-xl">Our Services</h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">
        {serviceCategories.map((service, i) => (
          <button
            key={service.id}
            onClick={() => navigate(service.route)}
            className={cn(
              'flex flex-col items-center gap-2 p-4 rounded-3xl border border-border bg-card transition-all active:scale-95',
              service.active
                ? 'hover:shadow-md hover:border-primary/30'
                : 'opacity-60',
              'animate-fade-in-up'
            )}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center">
              {iconMap[service.icon] || <Scissors className="w-7 h-7 text-primary" />}
            </div>
            <span className="text-xs font-medium text-foreground text-center leading-tight lg:text-sm">
              {service.name}
            </span>
            {!service.active && (
              <span className="text-[9px] bg-muted text-muted-foreground rounded-full px-2 py-0.5">
                Soon
              </span>
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

export default ServiceGrid;
