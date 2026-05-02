import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { Star } from 'lucide-react';
import { rateBooking, reportComplaint } from '@/lib/bookingsStore';
import { generateId, type Booking, type ComplaintCategory, type ComplaintSeverity } from '@/types';
import { toast } from 'sonner';

const CATEGORIES: ComplaintCategory[] = ['Late', 'Pet handling', 'Pricing', 'Communication', 'Other'];
const SEVERITIES: ComplaintSeverity[] = ['low', 'medium', 'high'];

interface RateAndReportProps {
  booking: Booking;
  onUpdated: () => void;
}

const RateAndReport = ({ booking, onUpdated }: RateAndReportProps) => {
  const [stars, setStars] = useState(booking.rating?.stars ?? 0);
  const [comment, setComment] = useState(booking.rating?.comment ?? '');
  const [showReport, setShowReport] = useState(false);
  const [category, setCategory] = useState<ComplaintCategory>('Late');
  const [severity, setSeverity] = useState<ComplaintSeverity>('medium');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);

  const submitRating = () => {
    if (!stars) return;
    rateBooking(booking.id, { stars, comment: comment.trim() || undefined });
    toast.success('Thanks for your feedback! 💛');
    onUpdated();
  };

  const submitReport = () => {
    if (!description.trim()) return;
    reportComplaint({
      id: generateId(),
      bookingId: booking.id,
      category,
      severity,
      description: description.trim(),
      photos,
      createdAt: new Date().toISOString(),
    });
    toast.success('Issue reported. We\'ll be in touch.');
    setDescription('');
    setPhotos([]);
    setShowReport(false);
    onUpdated();
  };

  const addPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhotos(p => [...p, String(reader.result)]);
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4">
      <div className="bg-card rounded-3xl border border-border p-4">
        <h3 className="text-sm font-bold text-foreground mb-1">Rate your experience</h3>
        <p className="text-xs text-muted-foreground mb-3">How was your service?</p>
        <div className="flex gap-2 mb-3">
          {[1, 2, 3, 4, 5].map(n => (
            <button key={n} onClick={() => setStars(n)} aria-label={`${n} stars`}>
              <Star className={cn('w-7 h-7 transition-colors', n <= stars ? 'fill-primary text-primary' : 'text-muted-foreground')} />
            </button>
          ))}
        </div>
        <Textarea
          placeholder="Tell us more (optional)"
          value={comment}
          onChange={e => setComment(e.target.value)}
          className="rounded-2xl resize-none mb-3"
          rows={2}
        />
        <Button onClick={submitRating} disabled={!stars} className="w-full rounded-full h-11 font-semibold">
          {booking.rating ? 'Update rating' : 'Submit rating'}
        </Button>
      </div>

      <div className="bg-card rounded-3xl border border-border p-4">
        <h3 className="text-sm font-bold text-foreground mb-1">Report an issue</h3>
        <p className="text-xs text-muted-foreground mb-3">Something went wrong? Let us know.</p>
        {!showReport ? (
          <Button variant="outline" onClick={() => setShowReport(true)} className="w-full rounded-full h-11">
            Report a problem
          </Button>
        ) : (
          <div className="space-y-3 animate-fade-in-up">
            <div>
              <label className="text-xs font-medium text-foreground mb-1 block">Category</label>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map(c => (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={cn(
                      'p-2 rounded-2xl border text-xs font-medium',
                      category === c ? 'border-primary bg-secondary text-foreground' : 'border-border bg-background text-foreground',
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-1 block">Severity</label>
              <div className="flex gap-2">
                {SEVERITIES.map(s => (
                  <button
                    key={s}
                    onClick={() => setSeverity(s)}
                    className={cn(
                      'flex-1 py-2 rounded-2xl border text-xs font-medium capitalize',
                      severity === s ? 'border-primary bg-secondary text-foreground' : 'border-border bg-background text-foreground',
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <Textarea
              placeholder="Describe the issue..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="rounded-2xl resize-none"
              rows={3}
            />
            <div className="flex flex-wrap gap-2">
              {photos.map((p, i) => (
                <img key={i} src={p} alt="evidence" className="w-16 h-16 rounded-xl object-cover" />
              ))}
              <label className="w-16 h-16 rounded-xl border-2 border-dashed border-border flex items-center justify-center cursor-pointer text-xs text-muted-foreground">
                + Photo
                <input type="file" accept="image/*" onChange={addPhoto} className="hidden" />
              </label>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowReport(false)} className="flex-1 rounded-full">Cancel</Button>
              <Button onClick={submitReport} disabled={!description.trim()} className="flex-1 rounded-full">Submit</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RateAndReport;
