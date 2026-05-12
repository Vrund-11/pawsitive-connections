import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Home as HomeIcon, Hospital, Stethoscope } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';

const options = [
  {
    id: 'vet-on-call',
    title: 'Vet On-Call',
    blurb: 'A certified vet visits you at home for checkups, vaccinations & follow-ups.',
    badge: 'Same-day',
    Icon: HomeIcon,
    accent: 'bg-svc-vet-soft text-svc-vet',
    priceFrom: 399,
    route: '/book/vet-on-call',
  },
  {
    id: 'at-clinic',
    title: 'At Clinic Visit',
    blurb: 'Book a slot at a partner clinic for diagnostics, dental, X-ray & specialist care.',
    badge: 'From tomorrow',
    Icon: Hospital,
    accent: 'bg-svc-clinic-soft text-svc-clinic',
    priceFrom: 249,
    route: '/book/at-clinic',
  },
];

const VetConsultationChooser = () => {
  const navigate = useNavigate();

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto px-4 pt-4 pb-10">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="mb-6 flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center shrink-0">
            <Stethoscope className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-serif text-foreground leading-tight">Vet Consultation</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Pick how you'd like to see the vet — we handle the rest.
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {options.map(({ id, title, blurb, badge, Icon, accent, priceFrom, route }) => (
            <button
              key={id}
              onClick={() => navigate(route)}
              className="group text-left bg-card border border-border rounded-3xl p-5 shadow-card hover:shadow-elevated hover:-translate-y-0.5 hover:border-primary/30 transition-all active:scale-[0.99]"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${accent}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wide bg-secondary text-primary px-2.5 py-1 rounded-full">
                  {badge}
                </span>
              </div>
              <h2 className="text-xl font-serif text-foreground">{title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mt-1.5">{blurb}</p>
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
                <div>
                  <p className="text-[11px] text-muted-foreground">Starting at</p>
                  <p className="text-base font-bold text-foreground">₹{priceFrom}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                  Book
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </AppShell>
  );
};

export default VetConsultationChooser;
