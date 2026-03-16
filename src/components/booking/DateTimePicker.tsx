import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { CalendarDays, Clock } from 'lucide-react';

interface DateTimePickerProps {
  selectedDate: Date | null;
  selectedTime: string | null;
  onSelectDate: (date: Date) => void;
  onSelectTime: (time: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const timeSlots = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
  '06:00 PM', '07:00 PM',
];

const DateTimePicker = ({ selectedDate, selectedTime, onSelectDate, onSelectTime, onNext, onBack }: DateTimePickerProps) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div className="px-4 py-6 animate-fade-in-up">
      <h2 className="text-xl font-bold text-foreground mb-1">Pick Date & Time</h2>
      <p className="text-sm text-muted-foreground mb-6">
        When would you like the service? 📅
      </p>

      <div className="bg-card rounded-3xl border border-border p-3 mb-6">
        <div className="flex items-center gap-2 mb-3 px-1">
          <CalendarDays className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Select Date</span>
        </div>
        <Calendar
          mode="single"
          selected={selectedDate ?? undefined}
          onSelect={(date) => date && onSelectDate(date)}
          disabled={(date) => date < today}
          className="pointer-events-auto mx-auto"
        />
      </div>

      {selectedDate && (
        <div className="mb-6 animate-fade-in-up">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Select Time Slot</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {timeSlots.map((slot) => (
              <button
                key={slot}
                onClick={() => onSelectTime(slot)}
                className={cn(
                  'py-2.5 rounded-2xl text-xs font-medium transition-all border-2 active:scale-95',
                  selectedTime === slot
                    ? 'border-primary bg-secondary text-foreground shadow-sm'
                    : 'border-border bg-card text-muted-foreground'
                )}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3 mt-6">
        <Button variant="outline" onClick={onBack} className="flex-1 rounded-full h-12">Back</Button>
        <Button onClick={onNext} disabled={!selectedDate || !selectedTime} className="flex-1 rounded-full h-12 font-semibold shadow-lg shadow-primary/25">
          Continue
        </Button>
      </div>
    </div>
  );
};

export default DateTimePicker;
