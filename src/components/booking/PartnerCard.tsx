import { Star, Briefcase, Award } from 'lucide-react';
import type { Partner } from '@/types';
import { cn } from '@/lib/utils';

interface PartnerCardProps {
  partner: Partner;
  className?: string;
  compact?: boolean;
}

const PartnerCard = ({ partner, className, compact }: PartnerCardProps) => {
  return (
    <div className={cn(
      'bg-card rounded-3xl border border-border p-4 flex items-center gap-4',
      className,
    )}>
      <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-3xl flex-shrink-0">
        {partner.photo}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-foreground text-sm truncate">{partner.name}</h3>
        {!compact && partner.bio && (
          <p className="text-[11px] text-muted-foreground line-clamp-1">{partner.bio}</p>
        )}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5">
          <span className="flex items-center gap-1 text-xs text-foreground font-medium">
            <Star className="w-3 h-3 text-primary fill-primary" />
            {partner.rating.toFixed(1)}
          </span>
          <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <Briefcase className="w-3 h-3" />
            {partner.jobsDone} jobs
          </span>
          <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <Award className="w-3 h-3" />
            {partner.yearsExperience}y exp
          </span>
        </div>
      </div>
    </div>
  );
};

export default PartnerCard;
