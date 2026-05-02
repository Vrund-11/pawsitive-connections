import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface StickyCheckoutBarProps {
  total: number;
  subtitle?: string;
  ctaLabel?: string;
  disabled?: boolean;
  onContinue: () => void;
}

const StickyCheckoutBar = ({
  total, subtitle, ctaLabel = 'Continue to Payment', disabled, onContinue,
}: StickyCheckoutBarProps) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-lg border-t border-border pb-safe">
      <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-[11px] text-muted-foreground">{subtitle ?? 'Estimated total'}</p>
          <p className="text-lg font-bold text-foreground leading-tight">₹{total}</p>
        </div>
        <Button
          onClick={onContinue}
          disabled={disabled}
          className="rounded-full h-12 px-5 font-semibold shadow-lg shadow-primary/25"
        >
          {ctaLabel}
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
};

export default StickyCheckoutBar;
