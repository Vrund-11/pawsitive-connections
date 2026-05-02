import { Pencil } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SummaryChipProps {
  label: string;
  value: string;
  onEdit: () => void;
}

const SummaryChip = ({ label, value, onEdit }: SummaryChipProps) => (
  <div className="flex items-center justify-between gap-3 bg-secondary/60 rounded-2xl px-4 py-3 animate-fade-in-up">
    <div className="min-w-0">
      <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-medium">{label}</p>
      <p className="text-sm font-semibold text-foreground truncate">{value}</p>
    </div>
    <button
      onClick={onEdit}
      className={cn(
        'flex items-center gap-1 text-xs font-medium text-primary px-3 py-1.5 rounded-full',
        'bg-card border border-border hover:border-primary/40 transition-colors',
      )}
      aria-label={`Edit ${label}`}
    >
      <Pencil className="w-3 h-3" />
      Edit
    </button>
  </div>
);

export default SummaryChip;
