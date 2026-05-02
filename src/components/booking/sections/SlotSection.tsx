import { useMemo } from 'react';
import { addDays, format, isSameDay, startOfDay } from 'date-fns';
import { cn } from '@/lib/utils';
import { SLOTS } from '@/data/serviceVariants';
import type { Slot, SlotKey } from '@/types';

interface SlotSectionProps {
  value: Slot | null;
  onChange: (slot: Slot) => void;
}

const SlotSection = ({ value, onChange }: SlotSectionProps) => {
  const today = startOfDay(new Date());
  const days = useMemo(() => Array.from({ length: 14 }, (_, i) => addDays(today, i)), [today]);
  const selectedDate = value?.date ? new Date(value.date) : null;
  const now = new Date();

  const pickDate = (d: Date) => {
    const iso = format(d, 'yyyy-MM-dd');
    onChange({ date: iso, slot: value?.slot ?? '10-12' });
  };

  const pickSlot = (slotKey: SlotKey) => {
    const date = value?.date ?? format(today, 'yyyy-MM-dd');
    onChange({ date, slot: slotKey });
  };

  const isSlotDisabled = (slotKey: SlotKey) => {
    if (!selectedDate) return false;
    if (!isSameDay(selectedDate, today)) return false;
    const slot = SLOTS.find(s => s.key === slotKey);
    if (!slot) return false;
    return now.getHours() >= slot.startHour;
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
        {days.map(d => {
          const sel = selectedDate ? isSameDay(d, selectedDate) : false;
          const isToday = isSameDay(d, today);
          return (
            <button
              key={d.toISOString()}
              onClick={() => pickDate(d)}
              className={cn(
                'flex flex-col items-center justify-center min-w-[56px] h-[68px] rounded-2xl border-2 transition-all flex-shrink-0',
                sel ? 'border-primary bg-secondary' : 'border-border bg-card',
              )}
            >
              <span className="text-[10px] uppercase text-muted-foreground font-medium">{format(d, 'EEE')}</span>
              <span className="text-lg font-bold text-foreground leading-tight">{format(d, 'd')}</span>
              <span className="text-[10px] text-muted-foreground">{isToday ? 'Today' : format(d, 'MMM')}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-2">
        {SLOTS.map(s => {
          const disabled = isSlotDisabled(s.key);
          const sel = value?.slot === s.key && !!value?.date;
          return (
            <button
              key={s.key}
              onClick={() => !disabled && pickSlot(s.key)}
              disabled={disabled}
              className={cn(
                'h-12 rounded-2xl border-2 text-sm font-medium transition-all',
                sel ? 'border-primary bg-secondary text-foreground shadow-sm' : 'border-border bg-card text-foreground',
                disabled && 'opacity-40 cursor-not-allowed',
              )}
            >
              {s.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SlotSection;
