import { useMemo, useState } from 'react';
import { addDays, format, isSameDay, startOfDay } from 'date-fns';
import { Calendar as CalendarIcon, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { SLOTS } from '@/data/serviceVariants';
import {
  isSlotAvailable,
  isSlotInPast,
  getNextAvailableSlots,
  isDateFullyBooked,
} from '@/data/partnerSchedule';
import type { Partner, ServiceKey, Slot, SlotKey } from '@/types';

interface SlotSectionProps {
  value: Slot | null;
  onChange: (slot: Slot) => void;
  /** When provided, slots are validated against this partner's availability. */
  partner?: Partner | null;
  serviceKey?: ServiceKey | null;
}

const SlotSection = ({ value, onChange, partner, serviceKey }: SlotSectionProps) => {
  const today = startOfDay(new Date());
  const tomorrow = addDays(today, 1);
  const selectedDate = value?.date ? new Date(value.date) : null;
  const [open, setOpen] = useState(false);

  // Date-range rules per service
  // - vet-on-call: today only (urgent home visits)
  // - grooming / at-clinic: tomorrow onwards (needs prep / clinic schedule)
  const minDate = serviceKey === 'vet-on-call' ? today : tomorrow;
  const maxDate = serviceKey === 'vet-on-call' ? today : addDays(today, 30);
  const defaultDateIso = format(minDate, 'yyyy-MM-dd');

  const pickDate = (d: Date | undefined) => {
    if (!d) return;
    const iso = format(d, 'yyyy-MM-dd');
    onChange({ date: iso, slot: value?.slot ?? '10-12' });
    setOpen(false);
  };

  const pickSlot = (slotKey: SlotKey) => {
    const date = value?.date ?? defaultDateIso;
    onChange({ date, slot: slotKey });
  };

  const slotState = (slotKey: SlotKey) => {
    const date = value?.date ?? defaultDateIso;
    const candidate: Slot = { date, slot: slotKey };
    if (isSlotInPast(candidate)) return 'past' as const;
    if (partner && !isSlotAvailable(partner.id, candidate)) return 'busy' as const;
    return 'free' as const;
  };

  const showAlternatives =
    !!partner && !!value?.date && isDateFullyBooked(partner.id, value.date);

  const alternatives = useMemo(
    () => (partner ? getNextAvailableSlots(partner.id, 4) : []),
    // re-eval when partner or value changes
    [partner, value?.date, value?.slot],
  );

  return (
    <div className="space-y-4">
      {/* Date picker (calendar popover) */}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              'w-full h-14 justify-start rounded-2xl border-2 px-4 text-left font-medium',
              selectedDate ? 'border-primary bg-secondary text-foreground' : 'border-border bg-card text-foreground',
            )}
          >
            <CalendarIcon className="w-4 h-4 mr-3 text-primary" />
            {selectedDate ? (
              <span>{format(selectedDate, 'EEE, d MMM yyyy')}</span>
            ) : (
              <span className="text-muted-foreground">
                {serviceKey === 'vet-on-call' ? 'Today only' : 'Pick a date (from tomorrow)'}
              </span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={selectedDate ?? undefined}
            onSelect={pickDate}
            disabled={(d) => d < minDate || d > maxDate}
            initialFocus
            className={cn('p-3 pointer-events-auto')}
          />
        </PopoverContent>
      </Popover>

      {/* Time slots — only after date chosen */}
      {value?.date && (
        <div>
          <p className="text-xs font-medium text-foreground mb-2">Available time slots</p>
          <div className="grid grid-cols-2 gap-2">
            {SLOTS.map(s => {
              const state = slotState(s.key);
              const disabled = state !== 'free';
              const sel = value?.slot === s.key && !disabled;
              return (
                <button
                  key={s.key}
                  onClick={() => !disabled && pickSlot(s.key)}
                  disabled={disabled}
                  className={cn(
                    'h-14 rounded-2xl border-2 text-sm font-medium transition-all flex flex-col items-center justify-center',
                    sel
                      ? 'border-primary bg-secondary text-foreground shadow-sm'
                      : 'border-border bg-card text-foreground',
                    disabled && 'opacity-50 cursor-not-allowed',
                  )}
                >
                  <span>{s.label}</span>
                  {state === 'busy' && (
                    <span className="text-[10px] text-destructive mt-0.5">Partner busy</span>
                  )}
                  {state === 'past' && (
                    <span className="text-[10px] text-muted-foreground mt-0.5">Passed</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Partner alternatives banner */}
      {showAlternatives && (
        <div className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-4 animate-fade-in-up">
          <div className="flex items-start gap-2 mb-3">
            <AlertCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-foreground">
                {partner?.name.split(' ')[0]} is fully booked on this day
              </p>
              <p className="text-xs text-muted-foreground">
                Here are the next available slots — tap to select.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {alternatives.map((alt, i) => {
              const lbl = SLOTS.find(s => s.key === alt.slot)?.label ?? '';
              return (
                <button
                  key={i}
                  onClick={() => onChange(alt)}
                  className="bg-card border-2 border-border rounded-2xl p-2.5 text-left hover:border-primary transition-colors"
                >
                  <p className="text-[11px] text-muted-foreground">
                    {format(new Date(alt.date), 'EEE, d MMM')}
                  </p>
                  <p className="text-xs font-semibold text-foreground">{lbl}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Selected confirmation */}
      {value?.date && value?.slot && slotState(value.slot) === 'free' && (
        <div className="text-xs text-muted-foreground">
          Selected:{' '}
          <span className="font-semibold text-foreground">
            {format(new Date(value.date), 'EEE, d MMM')} •{' '}
            {SLOTS.find(s => s.key === value.slot)?.label}
          </span>
          {isSameDay(new Date(value.date), today) && ' (Today)'}
        </div>
      )}
    </div>
  );
};

export default SlotSection;
